import {
  ApplicationConfig,
  importProvidersFrom,
  isDevMode,
  LOCALE_ID,
} from '@angular/core';
import { provideToastr } from 'ngx-toastr';
import { provideStore, StoreModule } from '@ngrx/store';
import { Utilities } from './core/utilities';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app-routing.module';
import {
  MSAL_GUARD_CONFIG,
  MSAL_INSTANCE,
  MSAL_INTERCEPTOR_CONFIG,
  MsalBroadcastService,
  MsalGuard,
  MsalInterceptor,
  MsalService,
} from '@azure/msal-angular';
import { MSALInstanceFactory } from './shared/msal/MSALInstanceFactory';
import { MSALGuardConfigFactory } from './shared/msal/MSALGuardConfigFactory';
import { MSALInterceptorConfigFactory } from './shared/msal/MSALInterceptorConfigFactory';
import { RoutingStoreModule } from './store/routing-store/routing-store.module';
import { SubProjectStoreModule } from './store/sub-project-store/sub-project-store.module';
import { UserStoreModule } from './store/user-store/user-store.module';
import { NotificationStoreModule } from './store/notification-store/notification-store.module';
import { EffectsModule } from '@ngrx/effects';
import { ErrorEffects } from './core/errors';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { NotificationModule } from './pages/notifications/notification.module';
import { ConfirmationDialogService } from './shared/confirm-dialog/confirmation-dialog.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideToastr({
      toastClass: 'tec-toastr-overlay',
      messageClass: 'tec-toastr-message',
      titleClass: 'tec-toastr-title',
      timeOut: 3000,
      tapToDismiss: true,
    }),
    provideStore(),
    Utilities,
    { provide: LOCALE_ID, useValue: 'de-DE' },
    importProvidersFrom(HttpClientModule),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MsalInterceptor,
      multi: true,
    },
    {
      provide: MSAL_INSTANCE,
      useFactory: MSALInstanceFactory,
    },
    {
      provide: MSAL_GUARD_CONFIG,
      useFactory: MSALGuardConfigFactory,
    },
    {
      provide: MSAL_INTERCEPTOR_CONFIG,
      useFactory: MSALInterceptorConfigFactory,
    },
    MsalService,
    MsalGuard,
    MsalBroadcastService,
    ConfirmationDialogService,
    importProvidersFrom(
      RoutingStoreModule,
      SubProjectStoreModule,
      UserStoreModule,
      NotificationModule,
      NotificationStoreModule,
      StoreModule.forRoot({}, {}),
      EffectsModule.forRoot([ErrorEffects]),
      StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: !isDevMode() })
    ),
  ],
};
