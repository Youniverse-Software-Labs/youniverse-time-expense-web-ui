import { Component, EventEmitter, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ProjectMember } from '../../../core/model';
import {
  selectAllProjectMembers,
  selectProjectMembersLoading,
} from '../../../store/project-member-store/project-member.selectors';
import {
  ProjectMemberActions,
  ProjectMemberServiceActions,
} from '../../../store/project-member-store/project-member.actions';
import { UserPermissionService } from '../../../core/services/user-permission.service';
import { ProjectMemberStoreService } from '../../../store/project-member-store/project-member-store.service';
import { Utilities } from '../../../core/utilities';
import { AsyncPipe, CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  FilterArchivedPipe,
  TableFilterPipe,
} from '../../../shared/pipes/table-filter.pipe';
import { RouterLink } from '@angular/router';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { ReportType } from '../../../view/csv-download-component/csv-data-viewer-component';
import { ProjectMemberStoreModule } from '../../../store/project-member-store/project-member-store.module';

@Component({
  selector: 'tec-project-member-list',
  templateUrl: './project-member-list.component.html',
  styleUrls: ['./project-member-list.component.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    FormsModule,
    DecimalPipe,
    TableFilterPipe,
    RouterLink,
    ConfirmDirective,
    CommonModule,
    FilterArchivedPipe,
    ProjectMemberStoreModule,
  ],
})
export class ProjectMemberListComponent {
  filterText: string;
  projectMembers$: Observable<ProjectMember[]>;
  loading$: Observable<boolean>;
  protected readonly Utilities = Utilities;
  @Output() selectProjectMember = new EventEmitter<ProjectMember>();
  includeArchived = false;

  constructor(
    private service: ProjectMemberStoreService,
    private store: Store,
    private userRoleService: UserPermissionService
  ) {
    this.filterText = '';
    this.projectMembers$ = this.store.select(selectAllProjectMembers);
    this.loading$ = this.store.select(selectProjectMembersLoading);
    this.store.dispatch(ProjectMemberActions.loadProjectMembers());
  }

  isAdmin(): boolean {
    return this.userRoleService.hasAdminPermission();
  }

  doDuplicate(projectMember: ProjectMember) {
    //Remove id from projectMember
    const { id, ...projectMemberClone } = projectMember;
    this.store.dispatch(
      ProjectMemberServiceActions.triggerProjectMemberCreate({
        projectMember: projectMemberClone,
      })
    );
  }

  doDelete(projectMember: ProjectMember) {
    this.store.dispatch(
      ProjectMemberServiceActions.triggerProjectMemberRemoval({
        id: projectMember.id,
      })
    );
  }

  doSelect(projectMember: ProjectMember) {
    this.selectProjectMember.emit(projectMember);
  }

  getCurrentMonthYear(): string {
    const currentDate = new Date();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const year = currentDate.getFullYear();
    return `${month}.${year}`;
  }

  getLoggedDaysSum(projectMembers: ProjectMember[]): number {
    return projectMembers.reduce(
      (total, projectMember) => total + (projectMember?.daysLogged || 0),
      0
    );
  }

  protected readonly ReportType = ReportType;
}
