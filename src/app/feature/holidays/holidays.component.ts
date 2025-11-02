import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { ActivatedRoute } from '@angular/router';
import {
  Holiday,
  HolidayCreate,
  HolidayStatus,
  ProjectMember,
  ProjectMemberWorkingDetails,
} from '../../core/model';
import {
  selectActiveProjectMember,
  selectProjectMembersLoading,
  selectProjectMemberWorkingDetails,
  selectUserProjectMember,
} from '../../store/project-member-store/project-member.selectors';
import { Utilities } from '../../core/utilities';
import { NotificationService } from '../../core/notification.service';
import { selectHolidays } from '../../store/holiday-store/holiday.selectors';
import { UserPermissionService } from '../../core/services/user-permission.service';
import { HolidayStoreService } from '../../store/holiday-store/holiday-store.service';
import { ProjectMemberActions } from '../../store/project-member-store/project-member.actions';
import { HolidayActions } from '../../store/holiday-store/holiday.actions';
import { selectUser } from '../../store/user-store/user.selectors';
import { TimeSheetCalendarComponent } from '../../shared/time-sheet-calendar/time-sheet-calendar.component';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfirmDirective } from '../../core/confirm.directive';
import {
  FilterHolidaysWithoutTypePipe,
  TableFilterPipe,
} from '../../shared/pipes/table-filter.pipe';
import { SumArrayPipe } from '../../shared/pipes/sum-array.pipe';
import { StatusTermPipe } from '../../shared/pipes/status-term.pipe';
import { HolidayAdminComponent } from '../../view/holiday-admin/holiday-admin.component';

@Component({
  selector: 'tec-holidays',
  templateUrl: './holidays.component.html',
  styleUrls: ['./holidays.component.scss'],
  standalone: true,
  imports: [
    TimeSheetCalendarComponent,
    AsyncPipe,
    FormsModule,
    ConfirmDirective,
    TableFilterPipe,
    CommonModule,
    SumArrayPipe,
    StatusTermPipe,
    FilterHolidaysWithoutTypePipe,
    HolidayAdminComponent,
  ],
})
export class HolidaysComponent implements OnInit {
  @Input() manageView = false;
  employee$: Observable<ProjectMember | undefined> = this.store.select(
    selectUserProjectMember
  );
  projectMemberWorkingDetails$: Observable<ProjectMemberWorkingDetails | null> =
    this.store.select(selectProjectMemberWorkingDetails);
  employeeData: ProjectMember | undefined;
  startDate: string = Utilities.getCurrentDate();
  endDate: string = Utilities.getCurrentDate();
  firstClickDate = '';
  halfDay = false;
  paid = true;
  comment = '';
  selectedDays: Date[] = [];
  pendingDays: Date[] = [];
  approvedDays: Date[] = [];
  nationalHolidays: Date[] = [];
  loading$: Observable<boolean> = this.store.select(
    selectProjectMembersLoading
  );
  holidays$: Observable<Holiday[]> = this.store.select(selectHolidays);
  filterText = '';
  selectedStatus = '';

  protected readonly Utilities = Utilities;
  protected readonly HolidayStatus = HolidayStatus;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    protected permissionService: UserPermissionService,
    private service: HolidayStoreService
  ) {}

  refreshProjectMemberWorkingDetails(setProjectMemberId: string) {
    const currentYear: string = new Date().getFullYear().toString();
    this.store.dispatch(
      ProjectMemberActions.loadProjectMemberWorkingDetailsByYearById({
        year: currentYear,
        id: setProjectMemberId,
      })
    );
  }

  ngOnInit() {
    if (this.manageView) {
      this.selectedStatus = 'Pending';
      this.store.dispatch(ProjectMemberActions.loadProjectMembers());
      this.store.dispatch(HolidayActions.loadAllHolidays());
    }
    if (!this.manageView) {
      this.route.params.subscribe(params => {
        const setProjectMemberId = params['id'] || '';
        if (setProjectMemberId != '') {
          this.employee$ = this.store.select(selectActiveProjectMember);
          this.store.dispatch(
            ProjectMemberActions.loadProjectMemberById({
              id: setProjectMemberId,
            })
          );
          this.refreshProjectMemberWorkingDetails(setProjectMemberId);
          this.store.dispatch(
            HolidayActions.loadHolidaysByEmployeeId({
              projectMemberId: setProjectMemberId,
            })
          );
        }
        //If no employeeId given by route, fetch from store user.projectMemberId
        else
          this.store.select(selectUser).subscribe(user => {
            if (user && user.projectMemberId) {
              this.employee$ = this.store.select(selectUserProjectMember);
              this.store.dispatch(
                ProjectMemberActions.loadProjectMemberById({
                  id: user.projectMemberId,
                })
              );
            }
            const currentYear: string = new Date().getFullYear().toString();
            this.store.dispatch(
              ProjectMemberActions.loadProjectMemberWorkingDetailsByYearById({
                year: currentYear,
                id: user.projectMemberId,
              })
            );
            this.store.dispatch(
              HolidayActions.loadHolidaysByEmployeeId({
                projectMemberId: user.projectMemberId,
              })
            );
          });
      });
    }
    this.employee$.subscribe(employeeData => {
      this.employeeData = employeeData;
    });
    this.holidays$.subscribe(holidays => {
      this.pendingDays = [];
      this.approvedDays = [];
      this.nationalHolidays = [];
      //highlight in calendar
      holidays.forEach(holiday => {
        if (holiday.status === HolidayStatus.Approved) {
          this.approvedDays.push(
            ...this.getDaysArray(holiday.startDate, holiday.endDate)
          );
        } else if (holiday.status === HolidayStatus.Pending) {
          this.pendingDays.push(
            ...this.getDaysArray(holiday.startDate, holiday.endDate)
          );
        } else if (holiday.status === HolidayStatus.NationalHoliday) {
          this.nationalHolidays.push(
            ...this.getDaysArray(holiday.startDate, holiday.endDate)
          );
        }
      });
      if (this.employeeData?.id)
        this.refreshProjectMemberWorkingDetails(this.employeeData.id);
    });
  }

  requestChanged() {
    //date range to calendar
    this.selectedDays = [];
    const currentDate = new Date(this.startDate);
    while (currentDate <= new Date(this.endDate)) {
      this.selectedDays.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
  }
  getDaysArray(startDate: string, endDate: string): Date[] {
    const result: Date[] = [];
    const currentDate = new Date(startDate);
    const endDateDate = new Date(endDate);
    while (Utilities.daysEarlierOrEqual(currentDate, endDateDate)) {
      result.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return result;
  }

  submitForm() {
    //Create request <- JSON of form {'startDate' : date_from, 'endDate' : date_from, 'halfDay' : half_day, ..}
    if (this.employeeData) {
      const holidayRequest: HolidayCreate = {
        projectMemberId: this.employeeData.id,
        startDate: this.startDate,
        endDate: this.endDate,
        halfDay: this.halfDay,
        paid: this.paid,
        comment: this.comment,
      };
      this.service.create(holidayRequest);
      console.log('holiday request submitted', holidayRequest);
    } else {
      this.notificationService.error('Kein Mitarbeiter ausgewählt.', 'Urlaub');
    }
  }

  deleteHoliday(holiday: Holiday) {
    this.service.delete(holiday.id);
  }

  setPendingHoliday(pendingHoliday: Holiday) {
    this.service.update({
      ...pendingHoliday,
      status: HolidayStatus.Pending,
    });
  }

  approveHoliday(pendingHoliday: Holiday) {
    this.service.update({
      ...pendingHoliday,
      status: HolidayStatus.Approved,
    });
  }

  rejectHoliday(pendingHoliday: Holiday) {
    this.service.update({
      ...pendingHoliday,
      status: HolidayStatus.Rejected,
    });
  }

  /* Choose date range */
  chooseDate($event: Date) {
    const clickedDate = $event;
    let startDate = new Date(this.startDate);
    let endDate = new Date(this.endDate);
    if (this.firstClickDate === '') {
      this.firstClickDate = Utilities.toDateString(clickedDate);
      startDate = clickedDate;
      endDate = clickedDate;
    } else {
      if (clickedDate.getTime() > startDate.getTime()) endDate = clickedDate;
      else startDate = clickedDate;
      this.firstClickDate = '';
    }
    this.startDate = Utilities.toDateString(startDate);
    this.endDate = Utilities.toDateString(endDate);
    this.selectedDays = this.getDaysArray(this.startDate, this.endDate);
  }
}
