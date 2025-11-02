import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { NotificationMessage } from '../../core/model';

export const NotificationActions = createActionGroup({
  source: 'Notification',
  events: {
    /*    'Create Notification': props<{ notification: NotificationMessage }>(),
    'Create Notification Success': props<{
      notification: NotificationMessage;
    }>(),
    'Create Notification Failure': props<{ error: Error }>(),*/
    'Delete Notification': props<{ id: string }>(),
    'Load NotificationsByEmployeeId': emptyProps(),
    'Load NotificationsByEmployeeId Success': props<{
      notifications: NotificationMessage[];
    }>(),
    'Load NotificationsByEmployeeId Failure': props<{ error: Error }>(),
    'Load AllNotifications': emptyProps(),
    'Load AllNotifications Success': props<{
      notifications: NotificationMessage[];
    }>(),
    'Load AllNotifications Failure': props<{ error: Error }>(),
  },
});
