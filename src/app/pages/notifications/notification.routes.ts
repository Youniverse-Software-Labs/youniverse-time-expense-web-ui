import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotificationComponent } from '../../feature/notification/notification.component';

export const NotificationRoutes: Routes = [
  { path: '', component: NotificationComponent },
  { path: ':id', component: NotificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(NotificationRoutes)],
  exports: [RouterModule],
})
export class NotificationRoutesModule {}
