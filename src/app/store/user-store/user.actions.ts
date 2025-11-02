import { createActionGroup, props } from '@ngrx/store';

export const UserActions = createActionGroup({
  source: 'User',
  events: {
    'Set User': props<{
      email: string;
      name: string;
      roles: string[];
      projectMemberId: string;
    }>(),
  },
});
