import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { ProjectActions, ProjectServiceActions } from './project.actions';
import { Project } from '../../core/model';
import { enteredProjectEdit } from '../../feature/project/project-edit/project-edit.actions';

export const projectFeatureKey = 'project';

export interface State extends EntityState<Project> {
  loading: boolean;
  activeProjectId: string | undefined;
}

export function getProjectId(project: Project): string {
  return project.id;
}

export const projectAdapter: EntityAdapter<Project> =
  createEntityAdapter<Project>();

export const initialState: State = projectAdapter.getInitialState({
  activeProjectId: undefined,
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(ProjectActions.loadProjects, (state): State => {
    return { ...state, loading: true };
  }),
  on(ProjectActions.loadProjectsSuccess, (state: State, action): State => {
    return projectAdapter.setAll(action.projects, {
      ...state,
      loading: false,
    });
  }),
  on(ProjectActions.loadProjectsFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(ProjectActions.loadProjectByIdSuccess, (state: State, action): State => {
    return projectAdapter.setOne(action.project, {
      ...state,
      activeProjectId: action.project.id,
      loading: false,
    });
  }),
  on(ProjectActions.loadProjectByIdFailure, (state): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  //MODIFYING ACTIONS
  on(enteredProjectEdit, (state: State, action) => {
    return {
      ...state,
      activeProjectId: action.id,
      loading: false,
    };
  }),
  on(ProjectActions.updateProject, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(ProjectActions.updateProjectSuccess, (state: State, action): State => {
    return projectAdapter.setOne(action.project, {
      ...state,
      loading: false,
    });
  }),
  on(ProjectActions.updateProjectFailure, (state: State): State => {
    return { ...state, loading: false };
  }),
  on(ProjectActions.createProject, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(ProjectActions.createProjectSuccess, (state: State, action): State => {
    return projectAdapter.addOne(action.project, {
      ...state,
      loading: false,
    });
  }),
  on(ProjectActions.createProjectFailure, (state: State): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  on(ProjectActions.deleteProjectSuccess, (state, action): State => {
    return projectAdapter.removeOne(action.id, {
      ...state,
      loading: false,
    });
  }),
  on(ProjectActions.deleteProjectFailure, (state): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  on(ProjectServiceActions.triggerProjectRemoval, (state): State => {
    return { ...state, loading: true };
  }),
  on(ProjectServiceActions.triggerProjectUpdate, (state): State => {
    return { ...state, loading: true };
  }),
  on(ProjectServiceActions.triggerProjectCreate, (state): State => {
    return { ...state, loading: true };
  })
);

export const projectFeature = createFeature({
  name: projectFeatureKey,
  reducer,
});
