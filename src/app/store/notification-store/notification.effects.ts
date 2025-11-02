import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { NotificationActions } from './notification.actions';
import { UtilsHttpService } from '../../core/utils-http.service';

@Injectable()
export class NotificationEffects {
  /*READ OPERATIONS*/
  loadAllNotifications$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(NotificationActions.loadAllNotifications),
      switchMap(() =>
        this.httpService.getAllNotifications().pipe(
          map(notifications =>
            NotificationActions.loadAllNotificationsSuccess({
              notifications: notifications.map(notification => ({
                ...notification,
              })),
            })
          ),
          catchError(error =>
            of(NotificationActions.loadAllNotificationsFailure({ error }))
          )
        )
      )
    );
  });

  loadNotificationsByEmployeeId = createEffect(() => {
    return this.actions$.pipe(
      ofType(NotificationActions.loadNotificationsByEmployeeId),
      switchMap(params =>
        this.httpService.getNotificationsByProjectMemberId().pipe(
          map(notifications =>
            NotificationActions.loadNotificationsByEmployeeIdSuccess({
              notifications: notifications.map(notification => ({
                ...notification,
              })),
            })
          ),
          catchError(error =>
            of(
              NotificationActions.loadNotificationsByEmployeeIdFailure({
                error,
              })
            )
          )
        )
      )
    );
  });

  constructor(
    private actions$: Actions,
    private httpService: UtilsHttpService
  ) {}
}
