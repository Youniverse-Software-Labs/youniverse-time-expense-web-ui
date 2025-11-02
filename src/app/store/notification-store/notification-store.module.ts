import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import * as fromNotification from './notification.reducer';
import { EffectsModule } from '@ngrx/effects';
import { NotificationEffects } from './notification.effects';
@NgModule({
  imports: [
    StoreModule.forFeature(
      fromNotification.notificationFeatureKey,
      fromNotification.reducer
    ),
    EffectsModule.forFeature([NotificationEffects]),
  ],
})
export class NotificationStoreModule {}
