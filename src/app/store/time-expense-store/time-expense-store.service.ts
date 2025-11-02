import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { TimeExpenseServiceActions } from './time-expense.actions';
import { TimeExpenseCreate } from '../../core/model';

@Injectable({
  providedIn: 'root',
})
export class TimeExpenseStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: TimeExpenseCreate): void {
    this.store.dispatch(
      TimeExpenseServiceActions.triggerTimeExpenseCreate({
        timeExpense: screeningEvent,
      })
    );
  }
}
