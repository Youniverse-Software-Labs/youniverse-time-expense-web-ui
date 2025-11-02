import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import {
  ProjectMemberActions,
  ProjectMemberServiceActions,
} from './project-member.actions';
import { ProjectMember, ProjectMemberWorkingDetails } from '../../core/model';
import { enteredProjectMemberEdit } from '../../feature/project-member/project-member-edit/project-member-edit.actions';

export const projectMemberFeatureKey = 'projectMember';

export interface State extends EntityState<ProjectMember> {
  loading: boolean;
  activeProjectMemberId: string | undefined;
  currentProjectMember: ProjectMember | null;
  workingDetails: ProjectMemberWorkingDetails | null;
}

export function getProjectMemberId(projectMember: ProjectMember): string {
  return projectMember.id;
}

export const projectMemberAdapter: EntityAdapter<ProjectMember> =
  createEntityAdapter<ProjectMember>();

export const initialState: State = projectMemberAdapter.getInitialState({
  activeProjectMemberId: undefined,
  currentProjectMember: null,
  loading: false,
  workingDetails: null,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(
    ProjectMemberActions.loadProjectMembers,
    ProjectMemberActions.loadProjectMemberById,
    ProjectMemberActions.loadProjectMemberByUser,
    ProjectMemberActions.loadProjectMemberWorkingDetailsById,
    ProjectMemberActions.loadProjectMemberWorkingDetailsByYearById,
    (state): State => {
      return { ...state, loading: true };
    }
  ),
  on(
    ProjectMemberActions.loadProjectMembersSuccess,
    (state: State, action): State => {
      return projectMemberAdapter.setAll(action.projectMembers, {
        ...state,
        loading: false,
      });
    }
  ),
  on(ProjectMemberActions.loadProjectMembersFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(
    ProjectMemberActions.loadProjectMemberByIdSuccess,
    (state, action): State => {
      return projectMemberAdapter.setOne(action.projectMember, {
        ...state,
        currentProjectMember: action.projectMember,
        activeProjectMemberId: action.projectMember?.id,
        loading: false,
      });
    }
  ),
  on(
    ProjectMemberActions.loadProjectMemberWorkingDetailsByIdSuccess,
    (state, action): State => {
      return {
        ...state,
        workingDetails: action.projectMemberWorkingDetails,
        loading: false,
      };
    }
  ),
  on(
    ProjectMemberActions.loadProjectMemberByIdFailure,
    ProjectMemberActions.loadProjectMemberWorkingDetailsByIdFailure,
    (state): State => {
      return {
        ...state,
        loading: false,
      };
    }
  ),
  //MODIFYING ACTIONS
  on(enteredProjectMemberEdit, (state: State, action) => {
    return {
      ...state,
      activeProjectMemberId: action.id,
      loading: false,
    };
  }),
  on(ProjectMemberActions.updateProjectMember, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(
    ProjectMemberActions.updateProjectMemberSuccess,
    (state: State, action): State => {
      return projectMemberAdapter.setOne(action.projectMember, {
        ...state,
        loading: false,
      });
    }
  ),
  on(ProjectMemberActions.updateProjectMemberFailure, (state: State): State => {
    return { ...state, loading: false };
  }),
  on(
    ProjectMemberActions.createProjectMember,
    (state: State, action): State => {
      return projectMemberAdapter.addOne(action.projectMember, {
        ...state,
        loading: true,
      });
    }
  ),
  on(
    ProjectMemberActions.createProjectMemberSuccess,
    (state: State, action): State => {
      return projectMemberAdapter.addOne(action.projectMember, {
        ...state,
        loading: false,
      });
    }
  ),
  on(ProjectMemberActions.deleteProjectMemberFailure, (state): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  on(
    ProjectMemberActions.deleteProjectMemberSuccess,
    (state: State, action): State => {
      return projectMemberAdapter.removeOne(action.id, {
        ...state,
        loading: false,
      });
    }
  ),
  on(
    ProjectMemberServiceActions.triggerProjectMemberRemoval,
    (state): State => {
      return { ...state, loading: true };
    }
  ),
  on(ProjectMemberServiceActions.triggerProjectMemberUpdate, (state): State => {
    return { ...state, loading: true };
  }),
  on(ProjectMemberServiceActions.triggerProjectMemberCreate, (state): State => {
    return { ...state, loading: true };
  })
);

export const projectMemberFeature = createFeature({
  name: projectMemberFeatureKey,
  reducer,
});
