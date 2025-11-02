import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { SubProject, SubProjectCreate } from '../../core/model';

export const SubProjectActions = createActionGroup({
  source: 'SubProject',
  events: {
    'Load SubProjects': emptyProps(),
    'Load SubProjects Success': props<{ subProjects: SubProject[] }>(),
    'Load SubProjects Failure': props<{ error: string }>(),
    'Load SubProjectsByProjectId': props<{ id: string }>(),
    'Load SubProjectsByProjectId Success': props<{
      subProjects: SubProject[];
    }>(),
    'Load SubProjectsByProjectId Failure': props<{ error: string }>(),
    'Load SubProjectById': props<{ id: string }>(),
    'Load SubProjectById Success': props<{ subProject: SubProject }>(),
    'Load SubProjectById Failure': props<{ error: string }>(),
    'Create SubProject': props<{ subProject: SubProject }>(),
    'Create SubProject Success': props<{ subProject: SubProject }>(),
    'Create SubProject Failure': props<{ error: string }>(),
    'Update SubProject': props<{ subProject: SubProject }>(),
    'Update SubProject Success': props<{ subProject: SubProject }>(),
    'Update SubProject Failure': props<{ error: string }>(),
    'Delete SubProject': props<{ id: string }>(),
    'Delete SubProject Success': props<{ id: string }>(),
    'Delete SubProject Failure': props<{ error: string }>(),
  },
});

export const SubProjectServiceActions = createActionGroup({
  source: 'SubProjectService',
  events: {
    'Trigger SubProject Update': props<{ subProject: SubProject }>(),
    'Trigger SubProject Create': props<{ subProject: SubProjectCreate }>(),
    'Trigger SubProject Removal': props<{ id: string }>(),
  },
});
