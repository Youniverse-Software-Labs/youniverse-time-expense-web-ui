import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';
import { HolidaysManageComponent } from '../../feature/holidays-manage/holidays-manage.component';
import { HolidaysComponent } from '../../feature/holidays/holidays.component';

export const HolidaysRoutes: Routes = [
  { path: 'manage', component: HolidaysManageComponent },
  { path: ':id', component: HolidaysComponent },
  { path: '', component: HolidaysComponent },
];

@NgModule({
  imports: [RouterModule.forChild(HolidaysRoutes)],
  exports: [RouterModule],
})
export class HolidaysRoutesModule {}
