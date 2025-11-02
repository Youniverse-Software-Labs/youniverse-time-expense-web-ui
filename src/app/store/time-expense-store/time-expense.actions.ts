import { createActionGroup, props } from '@ngrx/store';
import { TimeExpense, TimeExpenseCreate } from '../../core/model';

export const TimeExpenseActions = createActionGroup({
  source: 'TimeExpense',
  events: {
    'Load TimeExpenseById': props<{ projectMemberId: string; day: string }>(),
    'Load TimeExpenseById Success': props<{ timeExpense: TimeExpense }>(),
    'Load TimeExpenseById Failure': props<{ error: string }>(),

    'Load TimeExpense': props<{ day: string }>(),
    'Load TimeExpense Success': props<{ timeExpense: TimeExpense }>(),
    'Load TimeExpense Failure': props<{ error: string }>(),
    'Create TimeExpense': props<{ timeExpense: TimeExpense }>(),
    'Create TimeExpense Success': props<{ timeExpense: TimeExpense }>(),
    'Create TimeExpense Failure': props<{ error: string }>(),
  },
});
export const TimeExpenseServiceActions = createActionGroup({
  source: 'TimeExpenseService',
  events: {
    // 'Trigger TimeExpense Update': props<{
    //   id: string;
    //   timeExpense: TimeExpenseCreate;
    // }>(),
    'Trigger TimeExpense Create': props<{ timeExpense: TimeExpenseCreate }>(),
  },
});
