import { createFeatureSelector, createSelector } from '@ngrx/store';
import { User } from '../../core/model';

export const selectUserState = createFeatureSelector<User>('user');

export const selectUser = createSelector(selectUserState, state => state);

export const selectUserProjectMemberId = createSelector(
  selectUserState,
  state => state.projectMemberId
);

/*
export const selectUserState = createFeatureSelector<fromUser.State>(
  fromUser.userFeatureKey
);

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromUser.userAdapter.getSelectors();

export const selectUsersLoading = createSelector(
  selectUserState,
  (state) => state?.loading
);

export const selectUserEntities = createSelector(
  selectUserState,
  selectEntities
);

export const selectAllUsers = createSelector(selectUserState, selectAll);

export const selectActiveUserId = createSelector(
  selectUserState,
  (state: fromUser.State): string | undefined => {
    return state.activeUserId;
  }
);

export const selectActiveUser = createSelector(
  selectUserEntities,
  selectActiveUserId,
  (entities, entityId): User | undefined => {
    if (!entityId) {
      return undefined;
    }
    return entities[entityId];
  }
);
*/
