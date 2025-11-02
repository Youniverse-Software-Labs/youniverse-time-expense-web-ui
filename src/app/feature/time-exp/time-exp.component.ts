import { Component, Input, OnInit } from '@angular/core';
import { TimeExpenseService } from './time-expense.service';
import { catchError } from 'rxjs/operators';
import { Observable, of, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { TimeSheetCalendarComponent } from '../../shared/time-sheet-calendar/time-sheet-calendar.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  BookableProject, BookableSubProject,
  Project,
  ProjectMember,
  SubProjectTimeExpense,
  TimeExpense,
} from '../../core/model';
import { NotificationService } from '../../core/notification.service';
import {
  selectAllProjects,
  selectProjectsLoading,
} from '../../store/project-store/project.selectors';
import { ProjectActions } from '../../store/project-store/project.actions';
import { Utilities } from '../../core/utilities';
import { getEmptySubProjectTimeExpense } from '../../core/mock';
import {
  FilterArchivedPipe,
  FilterOverBookedPipe,
} from '../../shared/pipes/table-filter.pipe';

@Component({
  selector: 'tec-time-exp',
  templateUrl: './time-exp.component.html',
  styleUrls: ['./time-exp.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TimeSheetCalendarComponent,
    FilterArchivedPipe,
    FilterOverBookedPipe,
  ],
})
export class TimeExpComponent implements OnInit {
  @Input() employee$: Observable<ProjectMember | undefined> = of(undefined);
  employee: ProjectMember | undefined | null;
  loading$: Observable<boolean>;

  projects: BookableProject[] = [];
  selectedDate = Utilities.getCurrentDate();
  startTime = '';
  endTime = '';
  totalWorkDurationInMinutes!: number;
  breakDurationMinutes!: number;
  timeExpenses: SubProjectTimeExpense[] = [];
  unsubmittedDays: Date[] = [];
  submittedDays: Date[] = [];

  constructor(
    private timeExpenseService: TimeExpenseService,
    private notificationService: NotificationService,
    private store: Store
  ) {
    this.loading$ = this.store.select(selectProjectsLoading);
  }

  ngOnInit() {
    // Fetch projects and employees from the backend API
    this.timeExpenseService.getBookableProjects().subscribe(projects => {
      this.projects = projects;
      this.fetchTimeExpenses();
    });
    this.employee$.subscribe(employee => {
      this.employee = employee;
      this.fetchTimeExpenses();
    });
  }

  fetchTimeExpenses() {
    this.submittedDays = [];
    this.unsubmittedDays = [];
    if (this.employee) {
      this.startTime = '00:00';
      this.endTime = '00:00';
      const currentDate = new Date(this.selectedDate);
      const firstDay = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
      );
      const lastDay = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
      );
      this.timeExpenseService
        .getTimeExpensesRange(
          Number(this.employee?.id),
          Utilities.toDateString(firstDay),
          Utilities.toDateString(lastDay)
        )
        .subscribe(data => {
          //init current date
          this.timeExpenses = [];
          this.breakDurationMinutes = 0;
          data.forEach((obj: TimeExpense) => {
            if (obj.date === this.selectedDate) {
              //set current date time expenses
              this.timeExpenses = obj.subProjectsTimeExpenses;
              this.breakDurationMinutes = obj.breakDurationMinutes;
              this.totalWorkDurationInMinutes = obj.totalWorkDurationInMinutes;
              this.startTime = obj.startTime;
              this.endTime = obj.endTime;
            }
            if (obj.totalWorkDurationInMinutes > 0) {
              // Perform your operation here
              this.unsubmittedDays.push(new Date(obj.date));
            } else if (
              this.completelyValidBooked(
                obj.totalWorkDurationInMinutes,
                obj.startTime,
                obj.endTime
              )
            ) {
              this.submittedDays.push(new Date(obj.date));
            }
          });
        });
      this.updateWorkingTime();
    }
  }

  updateWorkingTime() {
    if (this.startTime && this.endTime) {
      this.totalWorkDurationInMinutes = Utilities.computeDurationInMinutes(
        this.startTime,
        this.endTime
      );

      const timeDistributed = this.timeExpenses.reduce(
        (accumulator, currentValue) =>
          accumulator + Number(currentValue.durationInMinutes),
        0
      );

      this.totalWorkDurationInMinutes -=
        timeDistributed + this.breakDurationMinutes;
    }
  }

  addTimeExpense() {
    this.timeExpenses.push(getEmptySubProjectTimeExpense());
  }

  setDuration(expense: SubProjectTimeExpense, value: string) {
    expense.durationInMinutes = Utilities.toMinutes(value);
    this.updateWorkingTime();
  }

  subProjectsOf(projectId: string): BookableSubProject[] {
    const project = this.projects.find(obj => obj.projectId == projectId);
    return project && project.subProjects ? project.subProjects : [];
  }

  abort() {
    this.ngOnInit();
  }

  invalidUser() {
    return this.employee == null;
  }

  completelyValidBooked(
    minutesNotDistributed: number,
    startTime: string,
    endTime: string
  ) {
    return (
      minutesNotDistributed === 0 &&
      Utilities.computeDurationInMinutes(startTime, endTime) > 0
    );
  }

  save() {
    const timeexpenses = {
      startTime: this.startTime,
      endTime: this.endTime,
      breakDurationMinutes: this.breakDurationMinutes,
      subProjectTimeExpenses: this.timeExpenses,
    };
    this.timeExpenseService
      .saveTimeExpenses(
        Number(this.employee?.id),
        this.selectedDate,
        timeexpenses
      )
      .pipe(
        catchError(error => {
          this.notificationService.error(
            'Arbeitszeiten konnten nicht gespeichert werden.',
            'Zeiterfassung'
          );
          return throwError(error);
        })
      )
      .subscribe(_ => {
        this.notificationService.success(
          'Arbeitszeiten erfasst.',
          'Zeiterfassung'
        );
        this.fetchTimeExpenses();
        this.store.dispatch(ProjectActions.loadProjects());
      });
  }
  chooseDate($event: Date) {
    this.selectedDate = Utilities.toDateString($event);
    this.fetchTimeExpenses();
  }

  valid(): boolean {
    if (!this.startTime || !this.endTime) return false;
    if (!this.selectedDate) return false;

    const startDateTime = new Date(`${this.selectedDate}T${this.startTime}`);
    const endDateTime = new Date(`${this.selectedDate}T${this.endTime}`);

    if (startDateTime > endDateTime) return false;

    if (this.totalWorkDurationInMinutes < 0) return false;

    // check project
    const conditionHoldsForAll = this.timeExpenses.every(
      (ex: SubProjectTimeExpense) => {
        return ex.projectId && ex.subProjectId;
      }
    );

    return conditionHoldsForAll;
  }

  protected readonly Utilities = Utilities;

  deleteRow(expense: SubProjectTimeExpense) {
    const index = this.timeExpenses.indexOf(expense);
    if (index !== -1) {
      this.timeExpenses.splice(index, 1);
    }
    this.totalWorkDurationInMinutes += expense.durationInMinutes;
  }

  checkin() {
    this.selectedDate = Utilities.getCurrentDate();
    this.startTime = new Date().toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  checkout() {
    this.selectedDate = Utilities.getCurrentDate();
    this.endTime = new Date().toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  fillBreakTime() {
    this.breakDurationMinutes += this.totalWorkDurationInMinutes;
    this.updateWorkingTime();
  }
}
