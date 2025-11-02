import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import * as fromTimeExpense from './time-expense.reducer';
import { EffectsModule } from '@ngrx/effects';
import { TimeExpenseEffects } from './time-expense.effects';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    StoreModule.forFeature(
      fromTimeExpense.timeExpenseFeatureKey,
      fromTimeExpense.reducer
    ),
    EffectsModule.forFeature([TimeExpenseEffects]),
  ],
})
export class TimeExpenseStoreModule {}
