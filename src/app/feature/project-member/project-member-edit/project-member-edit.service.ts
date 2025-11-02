import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveProjectMember } from '../../../store/project-member-store/project-member.selectors';
import { ProjectMemberStoreService } from '../../../store/project-member-store/project-member-store.service';
import { enteredProjectMemberEdit } from './project-member-edit.actions';
import { ProjectMemberActions } from '../../../store/project-member-store/project-member.actions';
import { ProjectMemberCreate } from '../../../core/model';
import { Utilities } from '../../../core/utilities';

@Injectable({
  providedIn: 'root',
})
export class ProjectMemberEditService {
  private _activeProjectMemberId?: string;
  activeProjectMember$ = this.store.select(selectActiveProjectMember);
  constructor(
    private readonly store: Store,
    private readonly common: ProjectMemberStoreService
  ) {}

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredProjectMemberEdit({ id }));
      this.store.dispatch(ProjectMemberActions.loadProjectMemberById({ id }));
      this._activeProjectMemberId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: ProjectMemberCreate): void {
    item.dailyMinutesToWork = Utilities.toMinutes(item.dailyHoursToWork);
    if (this._activeProjectMemberId) {
      this.common.update(this._activeProjectMemberId, item);
    }
  }

  create(item: ProjectMemberCreate): void {
    if (item) {
      this.common.create(item);
    }
  }
}
