import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Holiday, HolidayCreate } from '../../core/model';
import { HolidayServiceActions } from './holiday.actions';

@Injectable({
  providedIn: 'root',
})
export class HolidayStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: HolidayCreate): void {
    this.store.dispatch(
      HolidayServiceActions.triggerHolidayCreate({
        holiday: screeningEvent,
      })
    );
  }

  delete(id: string): void {
    this.store.dispatch(
      HolidayServiceActions.triggerHolidayRemoval({ id: id })
    );
  }

  update(holiday: Holiday): void {
    this.store.dispatch(
      HolidayServiceActions.triggerHolidayUpdate({
        holiday: holiday,
      })
    );
  }
}
