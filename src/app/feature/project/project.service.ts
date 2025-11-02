import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectProjectByRouter } from '../../store/project-store/project.selectors';
import { selectAllCustomers } from '../../store/customer-store/customer.selectors';
import { selectAllProjectMembers } from '../../store/project-member-store/project-member.selectors';
import { ProjectStoreService } from '../../store/project-store/project-store.service';
import { ProjectActions } from '../../store/project-store/project.actions';
import { CustomerActions } from '../../store/customer-store/customer.actions';
import { ProjectMemberActions } from '../../store/project-member-store/project-member.actions';
import { ProjectCreate } from '../../core/model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private _activeProjectId?: string;
  activeProject$ = this.store.select(selectProjectByRouter);
  customers$ = this.store.select(selectAllCustomers);
  projectMembers$ = this.store.select(selectAllProjectMembers);
  constructor(
    private readonly store: Store,
    private readonly common: ProjectStoreService
  ) {}

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(ProjectActions.loadProjectById({ id }));
      this.store.dispatch(CustomerActions.loadCustomers());
      this.store.dispatch(ProjectMemberActions.loadProjectMembers());
      this._activeProjectId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: ProjectCreate): void {
    if (this._activeProjectId) {
      this.common.update(this._activeProjectId, item);
    }
  }

  create(item: ProjectCreate): void {
    if (item) {
      this.common.create(item);
    }
  }
}
