import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { SubProject } from '../../core/model';
import {
  SubProjectActions,
  SubProjectServiceActions,
} from './sub-project.actions';
import { enteredSubProjectEdit } from '../../feature/sub-project/sub-project-edit/sub-project-edit.actions';
import { CustomerActions } from '../customer-store/customer.actions';

export const subProjectFeatureKey = 'subProject';

export interface State extends EntityState<SubProject> {
  loading: boolean;
  activeSubProjectId: string | undefined;
}

export function getSubProjectId(subProject: SubProject): string {
  return subProject.id;
}

export const subProjectAdapter: EntityAdapter<SubProject> =
  createEntityAdapter<SubProject>();

export const initialState: State = subProjectAdapter.getInitialState({
  activeSubProjectId: undefined,
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(SubProjectActions.loadSubProjectsByProjectId, (state): State => {
    return { ...state, loading: true };
  }),
  on(
    SubProjectActions.loadSubProjectsByProjectIdSuccess,
    (state, action): State => {
      return subProjectAdapter.setAll(action.subProjects, {
        ...state,
        loading: false,
      });
    }
  ),
  on(SubProjectActions.loadSubProjectsByProjectIdFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(SubProjectActions.loadSubProjects, (state): State => {
    return { ...state, loading: true };
  }),
  on(SubProjectActions.loadSubProjectsSuccess, (state, action): State => {
    return subProjectAdapter.setAll(action.subProjects, {
      ...state,
      loading: false,
    });
  }),
  on(SubProjectActions.loadSubProjectsFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(
    SubProjectActions.loadSubProjectByIdSuccess,
    (state: State, action): State => {
      return subProjectAdapter.setOne(action.subProject, {
        ...state,
        loading: false,
      });
    }
  ),
  on(SubProjectActions.loadSubProjectByIdSuccess, (state, action): State => {
    return subProjectAdapter.addOne(action.subProject, {
      ...state,
      loading: false,
    });
  }),
  on(SubProjectActions.loadSubProjectByIdFailure, (state): State => {
    return { ...state, loading: false };
  }),
  //MODIFYING ACTIONS
  on(enteredSubProjectEdit, (state: State, action) => {
    return {
      ...state,
      activeSubProjectId: action.id,
      loading: false,
    };
  }),
  on(SubProjectActions.updateSubProject, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(
    SubProjectActions.updateSubProjectSuccess,
    (state: State, action): State => {
      return subProjectAdapter.setOne(action.subProject, {
        ...state,
        loading: false,
      });
    }
  ),
  on(SubProjectActions.updateSubProjectFailure, (state: State): State => {
    return { ...state, loading: false };
  }),
  on(SubProjectActions.createSubProject, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(
    SubProjectActions.createSubProjectSuccess,
    (state: State, action): State => {
      return subProjectAdapter.addOne(action.subProject, {
        ...state,
        loading: false,
      });
    }
  ),
  on(SubProjectActions.createSubProjectFailure, (state: State): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  on(
    SubProjectActions.deleteSubProjectSuccess,
    (state: State, action): State => {
      return subProjectAdapter.removeOne(action.id, {
        ...state,
        loading: false,
      });
    }
  ),
  on(SubProjectActions.deleteSubProjectFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(CustomerActions.deleteCustomerFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(SubProjectServiceActions.triggerSubProjectRemoval, (state): State => {
    return { ...state, loading: true };
  }),
  on(SubProjectServiceActions.triggerSubProjectUpdate, (state): State => {
    return { ...state, loading: true };
  }),
  on(SubProjectServiceActions.triggerSubProjectCreate, (state): State => {
    return { ...state, loading: true };
  })
);

export const subProjectFeature = createFeature({
  name: subProjectFeatureKey,
  reducer,
});
