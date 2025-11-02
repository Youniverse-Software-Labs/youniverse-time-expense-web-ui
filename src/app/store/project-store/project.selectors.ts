import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromProject from './project.reducer';
import { Dictionary } from '@ngrx/entity';
import { Project } from '../../core/model';
import { selectRouteParams } from '../routing-store/routing.reducer';

export const selectProjectState = createFeatureSelector<fromProject.State>(
  fromProject.projectFeatureKey
);

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromProject.projectAdapter.getSelectors();

export const selectProjectsLoading = createSelector(
  selectProjectState,
  state => state?.loading
);

export const selectProjectLoading = createSelector(
  selectProjectState,
  state => state.loading
);

export const selectProjectEntities = createSelector(
  selectProjectState,
  selectEntities
);

export const selectAllProjects = createSelector(selectProjectState, selectAll);

export const selectActiveProjectId = createSelector(
  selectProjectState,
  (state: fromProject.State): string | undefined => {
    return state.activeProjectId;
  }
);

export const selectActiveProject = createSelector(
  selectProjectEntities,
  selectActiveProjectId,
  (entities, entityId): Project | undefined => {
    if (!entityId) {
      return undefined;
    }
    return entities[entityId];
  }
);

const selectProjectByRouteParam = createSelector(
  selectRouteParams,
  (params): string | undefined => {
    if (params != null) {
      return params['id'] as string;
    } else {
      return undefined;
    }
  }
);

export const selectProjectByRouter = createSelector(
  selectProjectEntities,
  selectProjectByRouteParam,
  (entities: Dictionary<Project>, entityId): Project | undefined => {
    if (entityId == null) {
      return undefined;
    }
    return entities[entityId];
  }
);
