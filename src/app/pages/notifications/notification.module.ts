import { NgModule } from '@angular/core';
import { NotificationComponent } from '../../feature/notification/notification.component';
import { NotificationRoutesModule } from './notification.routes';
import { NotificationStoreModule } from '../../store/notification-store/notification-store.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  imports: [
    BrowserAnimationsModule,
    NotificationComponent,
    NotificationRoutesModule,
    NotificationStoreModule,
  ],
})
export class NotificationModule {}
