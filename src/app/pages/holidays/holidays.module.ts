import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { FormsModule } from '@angular/forms';
import { HolidaysRoutesModule } from './holidays.routes';
import { HolidayStoreModule } from '../../store/holiday-store/holiday-store.module';
import { ConfirmDirective } from '../../core/confirm.directive';
import { HolidaysComponent } from '../../feature/holidays/holidays.component';
import { HolidaysManageComponent } from '../../feature/holidays-manage/holidays-manage.component';

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    HolidaysRoutesModule,
    HolidayStoreModule,
    PushPipe,
    ConfirmDirective,
    HolidaysComponent,
    HolidaysManageComponent,
  ],
  providers: [],
})
export class HolidaysModule {}
