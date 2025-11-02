import { createAction, props } from '@ngrx/store';

export const enteredProjectEdit = createAction(
  '[ProjectEdit] Project Edit entered',
  props<{ id: string }>()
);
