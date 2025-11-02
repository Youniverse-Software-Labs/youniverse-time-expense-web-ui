import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromProjectMember from './project-member.reducer';
import { ProjectMember, ProjectMemberWorkingDetails } from '../../core/model';
import { selectUserState } from '../user-store/user.selectors';

export const selectProjectMemberState =
  createFeatureSelector<fromProjectMember.State>(
    fromProjectMember.projectMemberFeatureKey
  );

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromProjectMember.projectMemberAdapter.getSelectors();

export const selectProjectMembersLoading = createSelector(
  selectProjectMemberState,
  state => state?.loading
);

export const selectProjectMemberEntities = createSelector(
  selectProjectMemberState,
  selectEntities
);

export const selectAllProjectMembers = createSelector(
  selectProjectMemberState,
  selectAll
);

export const selectActiveProjectMemberId = createSelector(
  selectProjectMemberState,
  (state: fromProjectMember.State): string | undefined => {
    return state.activeProjectMemberId;
  }
);

export const selectActiveProjectMember = createSelector(
  selectProjectMemberEntities,
  selectActiveProjectMemberId,
  (entities, entityId): ProjectMember | undefined => {
    if (!entityId) {
      return undefined;
    }
    return (entities as Record<string, ProjectMember>)[entityId];
  }
);

export const selectUserProjectMember = createSelector(
  selectProjectMemberEntities,
  selectUserState,
  (entities, userState): ProjectMember | undefined => {
    const projectMemberId = userState.projectMemberId;
    if (!projectMemberId) {
      return undefined;
    }
    return (entities as Record<string, ProjectMember>)[projectMemberId];
  }
);

export const selectProjectMemberWorkingDetails = createSelector(
  selectProjectMemberState,
  (state: fromProjectMember.State): ProjectMemberWorkingDetails | null => {
    return state.workingDetails;
  }
);
