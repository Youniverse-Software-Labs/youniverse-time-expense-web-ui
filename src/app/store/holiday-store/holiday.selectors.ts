import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromHoliday from './holiday.reducer';

export const selectHolidayState = createFeatureSelector<fromHoliday.State>(
  fromHoliday.holidayFeatureKey
);

const { selectAll } = fromHoliday.holidayAdapter.getSelectors();

export const selectHolidays = createSelector(selectHolidayState, selectAll);
