import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, filter, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { HolidayActions, HolidayServiceActions } from './holiday.actions';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { Utilities } from '../../core/utilities';
import { HolidayHttpService } from '../../core/http-services/holiday-http.service';

@Injectable()
export class HolidayEffects {
  readonly #holidayHttpService = inject(HolidayHttpService);
  readonly #actions$ = inject(Actions);
  /*READ OPERATIONS*/

  loadAllHolidays$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(HolidayActions.loadAllHolidays),
      switchMap(params =>
        this.#holidayHttpService.getAll().pipe(
          map(holiday => HolidayActions.loadHolidaysSuccess({ holiday })),
          catchError(error => of(HolidayActions.loadHolidaysFailure({ error })))
        )
      )
    );
  });

  loadHolidaysByEmployeeId$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(HolidayActions.loadHolidaysByEmployeeId),
      filter(params => neitherNullNorUndefined(params?.projectMemberId)),
      switchMap(params =>
        this.#holidayHttpService
          .getHolidaysByProjectMemberId(params?.projectMemberId)
          .pipe(
            map(holiday => HolidayActions.loadHolidaysSuccess({ holiday })),
            catchError(error =>
              of(HolidayActions.loadHolidaysFailure({ error }))
            )
          )
      )
    );
  });

  /*CRUD MODIFY OPERATIONS*/
  createHoliday$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(HolidayServiceActions.triggerHolidayCreate),
      filter(params => neitherNullNorUndefined(params?.holiday)),
      switchMap(params => {
        const holidayRequest = {
          ...params.holiday,
          startDate: Utilities.dateToInstant(params.holiday.startDate),
          endDate: params.holiday.endDate
            ? Utilities.dateToInstant(params.holiday.endDate)
            : '',
        };
        return this.#holidayHttpService.create(holidayRequest).pipe(
          map(holiday => HolidayActions.createHolidaySuccess({ holiday })),
          catchError(error =>
            of(HolidayActions.createHolidayFailure({ error }))
          )
        );
      })
    );
  });

  deleteHoliday$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(HolidayServiceActions.triggerHolidayRemoval),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#holidayHttpService.remove(params?.id).pipe(
          map(() => HolidayActions.deleteHolidaySuccess({ id: params?.id })),
          catchError(error =>
            of(HolidayActions.deleteHolidayFailure({ error }))
          )
        )
      )
    );
  });

  updateHoliday$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(HolidayServiceActions.triggerHolidayUpdate),
      filter(params => neitherNullNorUndefined(params?.holiday)),
      switchMap(params => {
        const holidayRequest = {
          ...params.holiday,
          startDate: Utilities.dateToInstant(params.holiday.startDate),
          endDate: params.holiday.endDate
            ? Utilities.dateToInstant(params.holiday.endDate)
            : '',
        };
        return this.#holidayHttpService.update(holidayRequest).pipe(
          map(holiday => HolidayActions.updateHolidaySuccess({ holiday })),
          catchError(error =>
            of(HolidayActions.updateHolidayFailure({ error }))
          )
        );
      })
    );
  });
}
