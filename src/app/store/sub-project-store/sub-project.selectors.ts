import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromSubProject from './sub-project.reducer';
import { Dictionary } from '@ngrx/entity';
import { selectRouteParams } from '../routing-store/routing.reducer';
import { SubProject } from '../../core/model';

export const selectSubProjectState =
  createFeatureSelector<fromSubProject.State>(
    fromSubProject.subProjectFeatureKey
  );

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromSubProject.subProjectAdapter.getSelectors();

export const selectSubProjectsLoading = createSelector(
  selectSubProjectState,
  state => state?.loading
);

export const selectSubProjectEntities = createSelector(
  selectSubProjectState,
  selectEntities
);

export const selectAllSubProjects = createSelector(
  selectSubProjectState,
  selectAll
);

export const selectSubProjects = createSelector(
  selectSubProjectState,
  selectAll
);

export const selectActiveSubProjectId = createSelector(
  selectSubProjectState,
  (state: fromSubProject.State): string | undefined => {
    return state.activeSubProjectId;
  }
);

const selectSubProjectByRouteParam = createSelector(
  selectRouteParams,
  (params): string | undefined => {
    if (params != null) {
      return params['subProjectId'] as string;
    } else {
      return undefined;
    }
  }
);

export const selectSubProjectByRouter = createSelector(
  selectSubProjectEntities,
  selectSubProjectByRouteParam,
  (entities: Dictionary<SubProject>, entityId): SubProject | undefined => {
    if (entityId == null) {
      console.log('Undefined SubProject EntityId from Route');
      return undefined;
    }
    return entities[entityId];
  }
);
