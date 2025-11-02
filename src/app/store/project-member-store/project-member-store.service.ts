import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProjectMemberCreate } from '../../core/model';
import { ProjectMemberServiceActions } from './project-member.actions';

@Injectable({
  providedIn: 'root',
})
export class ProjectMemberStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: ProjectMemberCreate): void {
    this.store.dispatch(
      ProjectMemberServiceActions.triggerProjectMemberCreate({
        projectMember: screeningEvent,
      })
    );
  }

  delete(id: string): void {
    this.store.dispatch(
      ProjectMemberServiceActions.triggerProjectMemberRemoval({ id: id })
    );
  }

  update(id: string, screeningEvent: ProjectMemberCreate): void {
    this.store.dispatch(
      ProjectMemberServiceActions.triggerProjectMemberUpdate({
        projectMember: {
          ...screeningEvent,
          id: id,
        },
      })
    );
  }
}
