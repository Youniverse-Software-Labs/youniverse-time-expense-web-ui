import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { SubProjectCreate } from '../../core/model';
import { SubProjectServiceActions } from './sub-project.actions';

@Injectable({
  providedIn: 'root',
})
export class SubProjectStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: SubProjectCreate): void {
    this.store.dispatch(
      SubProjectServiceActions.triggerSubProjectCreate({
        subProject: screeningEvent,
      })
    );
  }

  delete(id: string): void {
    this.store.dispatch(
      SubProjectServiceActions.triggerSubProjectRemoval({ id: id })
    );
  }

  update(id: string, screeningEvent: SubProjectCreate): void {
    this.store.dispatch(
      SubProjectServiceActions.triggerSubProjectUpdate({
        subProject: {
          ...screeningEvent,
          id: id,
        },
      })
    );
  }
}
