import { isDevMode, LOCALE_ID, NgModule } from '@angular/core';

import { Utilities } from './core/utilities';
import { SubProjectStoreModule } from './store/sub-project-store/sub-project-store.module';
import { registerLocaleData } from '@angular/common';
import { MsalRedirectComponent } from '@azure/msal-angular';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { ErrorEffects } from './core/errors';
import { RoutingStoreModule } from './store/routing-store/routing-store.module';
import localeDe from '@angular/common/locales/de';
registerLocaleData(localeDe);
import { UserStoreModule } from './store/user-store/user-store.module';
import { ProjectMemberStoreModule } from './store/project-member-store/project-member-store.module';
import { NotificationStoreModule } from './store/notification-store/notification-store.module';
import { NotificationModule } from './pages/notifications/notification.module';

@NgModule({
  bootstrap: [MsalRedirectComponent],
  imports: [
    RoutingStoreModule,
    SubProjectStoreModule,
    UserStoreModule,
    NotificationStoreModule,
    NotificationModule,
    ProjectMemberStoreModule,
    StoreModule.forRoot({}, {}),
    EffectsModule.forRoot([ErrorEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() }),
  ],
  providers: [Utilities, { provide: LOCALE_ID, useValue: 'de-DE' }],
})
export class AppModule {}
