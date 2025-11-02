import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectSubProjectByRouter } from '../../../store/sub-project-store/sub-project.selectors';
import { selectProjectByRouter } from '../../../store/project-store/project.selectors';
import { selectAllProjectMembers } from '../../../store/project-member-store/project-member.selectors';
import { SubProjectStoreService } from '../../../store/sub-project-store/sub-project-store.service';
import { SubProjectActions } from '../../../store/sub-project-store/sub-project.actions';
import { ProjectMemberActions } from '../../../store/project-member-store/project-member.actions';
import { SubProjectCreate } from '../../../core/model';

@Injectable({
  providedIn: 'root',
})
export class SubProjectEditService {
  private activeSubProjectId?: string;
  activeSubProject$ = this.store.select(selectSubProjectByRouter);
  project$ = this.store.select(selectProjectByRouter);
  projectMembers$ = this.store.select(selectAllProjectMembers);
  constructor(
    private readonly store: Store,
    private readonly common: SubProjectStoreService
  ) {}

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(SubProjectActions.loadSubProjectById({ id }));
      this.store.dispatch(ProjectMemberActions.loadProjectMembers());
      this.activeSubProjectId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: SubProjectCreate): void {
    if (this.activeSubProjectId) {
      this.common.update(this.activeSubProjectId, item);
    }
  }

  create(item: SubProjectCreate): void {
    if (item) {
      this.common.create(item);
    }
  }
}
