import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import * as fromHoliday from './holiday.reducer';
import { EffectsModule } from '@ngrx/effects';
import { HolidayEffects } from './holiday.effects';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    StoreModule.forFeature(fromHoliday.holidayFeatureKey, fromHoliday.reducer),
    EffectsModule.forFeature([HolidayEffects]),
  ],
})
export class HolidayStoreModule {}
