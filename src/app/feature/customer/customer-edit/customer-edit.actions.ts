import { createAction, props } from '@ngrx/store';

export const enteredCustomerEdit = createAction(
  '[CustomerEdit] Customer Edit entered',
  props<{ id: string }>()
);
