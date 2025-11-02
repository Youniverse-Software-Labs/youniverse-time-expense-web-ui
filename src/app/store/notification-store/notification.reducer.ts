import { createFeature, createReducer, on } from '@ngrx/store';
import { NotificationActions } from './notification.actions';
import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { NotificationMessage } from '../../core/model';

export const notificationFeatureKey = 'notification';

export interface State extends EntityState<NotificationMessage> {
  loading: boolean;
}

export const notificationAdapter: EntityAdapter<NotificationMessage> =
  createEntityAdapter<NotificationMessage>();

export const initialState: State = notificationAdapter.getInitialState({
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //REMOVE FROM STORE (LOCALLY)
  on(NotificationActions.deleteNotification, (state, action): State => {
    return notificationAdapter.removeOne(action.id, {
      ...state,
    });
  }),
  //LOADING ACTIONS
  on(NotificationActions.loadAllNotifications, (state): State => {
    return { ...state, loading: true };
  }),
  on(
    NotificationActions.loadAllNotificationsSuccess,
    (state: State, action): State => {
      return notificationAdapter.setAll(action.notifications, {
        ...state,
        loading: false,
      });
    }
  ),
  on(NotificationActions.loadAllNotificationsFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(NotificationActions.loadNotificationsByEmployeeId, (state): State => {
    return { ...state, loading: true };
  }),
  on(
    NotificationActions.loadNotificationsByEmployeeIdSuccess,
    (state: State, action): State => {
      return notificationAdapter.setAll(action.notifications, {
        ...state,
        loading: false,
      });
    }
  ),
  on(
    NotificationActions.loadNotificationsByEmployeeIdFailure,
    (state): State => {
      return { ...state, loading: false };
    }
  )
);

export const notificationFeature = createFeature({
  name: notificationFeatureKey,
  reducer,
});
