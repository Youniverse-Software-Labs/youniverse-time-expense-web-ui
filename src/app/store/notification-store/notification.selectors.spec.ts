import { selectNotificationState } from './notification.selectors';
import * as fromNotification from './notification.reducer';

describe('Notification Selectors', () => {
  it('should select the feature state', () => {
    const result = selectNotificationState({
      [fromNotification.notificationFeatureKey]: {},
    });

    expect(result).toEqual({});
  });
});
