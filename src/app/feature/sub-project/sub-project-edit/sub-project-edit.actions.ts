import { createAction, props } from '@ngrx/store';

export const enteredSubProjectEdit = createAction(
  '[SubProjectEdit] SubProject Edit entered',
  props<{ id: string }>()
);
