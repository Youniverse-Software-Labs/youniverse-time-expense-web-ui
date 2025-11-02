import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromNotification from './notification.reducer';
export const selectNotificationState =
  createFeatureSelector<fromNotification.State>(
    fromNotification.notificationFeatureKey
  );

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromNotification.notificationAdapter.getSelectors();
export const selectAllNotifications = createSelector(
  selectNotificationState,
  selectAll
);

export const selectNotificationsTotal = createSelector(
  selectNotificationState,
  selectTotal
);
