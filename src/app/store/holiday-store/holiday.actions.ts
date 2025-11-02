import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Holiday, HolidayCreate } from '../../core/model';

export const HolidayActions = createActionGroup({
  source: 'Holiday',
  events: {
    'Load HolidaysByEmployeeId': props<{ projectMemberId: string }>(),
    'Load AllHolidays': emptyProps(),
    'Load Holidays Success': props<{ holiday: Holiday[] }>(),
    'Load Holidays Failure': props<{ error: string }>(),
    'Create Holiday': props<{ holiday: Holiday }>(),
    'Create Holiday Success': props<{ holiday: Holiday }>(),
    'Create Holiday Failure': props<{ error: string }>(),
    'Update Holiday': props<{ holiday: Holiday }>(),
    'Update Holiday Success': props<{ holiday: Holiday }>(),
    'Update Holiday Failure': props<{ error: Error }>(),
    'Delete Holiday': props<{ id: string }>(),
    'Delete Holiday Success': props<{ id: string }>(),
    'Delete Holiday Failure': props<{ error: Error }>(),
  },
});
export const HolidayServiceActions = createActionGroup({
  source: 'HolidayService',
  events: {
    'Trigger Holiday Update': props<{
      holiday: Holiday;
    }>(),
    'Trigger Holiday Create': props<{ holiday: HolidayCreate }>(),
    'Trigger Holiday Removal': props<{ id: string }>(),
  },
});
