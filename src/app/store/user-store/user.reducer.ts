import { createReducer, on } from '@ngrx/store';
import { UserActions } from './user.actions';
import { User } from '../../core/model';
import { getEmptyUser } from '../../core/mock';

export const userFeatureKey = 'user';

export const initialState: User = getEmptyUser();

export const reducer = createReducer(
  initialState,
  on(UserActions.setUser, (state, { email, name, roles, projectMemberId }) => ({
    ...state,
    email,
    name,
    roles,
    projectMemberId,
  }))
);
