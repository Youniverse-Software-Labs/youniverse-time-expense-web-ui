import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, filter, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { TimeExpenseActions } from './time-expense.actions';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { Router } from '@angular/router';
import { TimeExpenseHttpService } from '../../core/http-services/time-expense-http.service';

@Injectable()
export class TimeExpenseEffects {
  readonly #timeExpenseHttpService = inject(TimeExpenseHttpService);
  readonly #actions$ = inject(Actions);
  readonly #router = inject(Router);

  /*READ OPERATIONS*/
  loadTimeExpenseById$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(TimeExpenseActions.loadTimeExpenseById),
      filter(
        params =>
          neitherNullNorUndefined(params?.projectMemberId) &&
          neitherNullNorUndefined(params?.projectMemberId)
      ),
      switchMap(params =>
        this.#timeExpenseHttpService
          .getTimeExpense(params?.projectMemberId, params?.day)
          .pipe(
            map(timeExpense =>
              TimeExpenseActions.loadTimeExpenseByIdSuccess({ timeExpense })
            ),
            catchError(error =>
              of(TimeExpenseActions.loadTimeExpenseByIdFailure({ error }))
            )
          )
      )
    );
  });

  loadTimeExpense$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(TimeExpenseActions.loadTimeExpense),
      switchMap(params =>
        this.#timeExpenseHttpService
          .getTimeExpenseForCurrentUser(params?.day)
          .pipe(
            map(timeExpense =>
              TimeExpenseActions.loadTimeExpenseByIdSuccess({ timeExpense })
            ),
            catchError(error =>
              of(TimeExpenseActions.loadTimeExpenseByIdFailure({ error }))
            )
          )
      )
    );
  });

  /*CRUD MODIFY OPERATIONS*/
  // createTimeExpense$ = createEffect(() => {
  //   return this.actions$.pipe(
  //     ofType(TimeExpenseServiceActions.triggerTimeExpenseCreate),
  //     filter((params) => neitherNullNorUndefined(params?.timeExpense)),
  //     switchMap((params) =>
  //       this.httpService.createTimeExpense(params?.timeExpense).pipe(
  //         map((timeExpense) =>
  //           TimeExpenseActions.createTimeExpenseSuccess({ timeExpense })
  //         ),
  //         catchError((error) =>
  //           of(TimeExpenseActions.createTimeExpenseFailure({ error }))
  //         )
  //       )
  //     )
  //   );
  // });
}
