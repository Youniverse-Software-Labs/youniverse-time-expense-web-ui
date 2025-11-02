import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProjectCreate } from '../../core/model';
import { ProjectServiceActions } from './project.actions';

@Injectable({
  providedIn: 'root',
})
export class ProjectStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: ProjectCreate): void {
    this.store.dispatch(
      ProjectServiceActions.triggerProjectCreate({ project: screeningEvent })
    );
  }

  delete(id: string): void {
    this.store.dispatch(
      ProjectServiceActions.triggerProjectRemoval({ id: id })
    );
  }

  update(id: string, screeningEvent: ProjectCreate): void {
    this.store.dispatch(
      ProjectServiceActions.triggerProjectUpdate({
        project: {
          ...screeningEvent,
          id: id,
        },
      })
    );
  }
}
