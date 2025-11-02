import { createAction, props } from '@ngrx/store';

export const enteredProjectMemberEdit = createAction(
  '[ProjectMemberEdit] ProjectMember Edit entered',
  props<{ id: string }>()
);
