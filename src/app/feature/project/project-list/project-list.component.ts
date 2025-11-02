import { Component, EventEmitter, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AsyncPipe, CommonModule, NgClass } from '@angular/common';
import {
  FilterArchivedPipe,
  TableFilterPipe,
} from '../../../shared/pipes/table-filter.pipe';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { Customer, Project } from '../../../core/model';
import { ProjectStoreService } from '../../../store/project-store/project-store.service';
import { selectAllCustomers } from '../../../store/customer-store/customer.selectors';
import {
  selectAllProjects,
  selectProjectsLoading,
} from '../../../store/project-store/project.selectors';
import { CustomerActions } from '../../../store/customer-store/customer.actions';
import {
  ProjectActions,
  ProjectServiceActions,
} from '../../../store/project-store/project.actions';
import { SubProjectActions } from '../../../store/sub-project-store/sub-project.actions';

@Component({
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    AsyncPipe,
    NgClass,
    TableFilterPipe,
    FilterArchivedPipe,
    ConfirmDirective,
  ],
  selector: 'tec-project-list',
  standalone: true,
  styleUrls: ['./project-list.component.scss'],
  templateUrl: './project-list.component.html',
})
export class ProjectListComponent {
  filterText = '';
  projects$: Observable<Project[]>;
  customers$: Observable<Customer[]>;
  loading$: Observable<boolean>;
  @Output() selectProject = new EventEmitter<Project>();
  includeArchived: boolean = false;

  constructor(private service: ProjectStoreService, private store: Store) {
    this.customers$ = this.store.select(selectAllCustomers);
    this.projects$ = this.store.select(selectAllProjects);
    this.loading$ = this.store.select(selectProjectsLoading);
    this.store.dispatch(CustomerActions.loadCustomers());
    this.store.dispatch(ProjectActions.loadProjects());
    this.store.dispatch(SubProjectActions.loadSubProjects());
  }

  getProjectInfo(projectId: string): Observable<string> {
    return this.projects$.pipe(
      map(projects => {
        const project = projects.find(p => p.id === projectId);
        if (project && project.subProjects) {
          return project.subProjects?.length?.toString();
        } else {
          return '0';
        }
      })
    );
  }

  getCustomerName(customerId: string): Observable<string> {
    return this.customers$.pipe(
      map(
        customers =>
          customers.find(customer => customer.id === customerId)?.name || ''
      )
    );
  }

  doDuplicate(project: Project) {
    //Remove id from project
    const { id, ...projectClone } = project;
    this.store.dispatch(
      ProjectServiceActions.triggerProjectCreate({ project: projectClone })
    );
  }

  doDelete(project: Project) {
    this.store.dispatch(
      ProjectServiceActions.triggerProjectRemoval({ id: project.id })
    );
  }

  doSelect(project: Project) {
    this.selectProject.emit(project);
  }
}
