import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Project, ProjectCreate } from '../../core/model';

export const ProjectActions = createActionGroup({
  source: 'Project',
  events: {
    'Load Projects': emptyProps(),
    'Load Projects Success': props<{ projects: Project[] }>(),
    'Load Projects Failure': props<{ error: string }>(),
    'Load ProjectById': props<{ id: string }>(),
    'Load ProjectById Success': props<{ project: Project }>(),
    'Load ProjectById Failure': props<{ error: string }>(),
    'Create Project': props<{ project: Project }>(),
    'Create Project Success': props<{ project: Project }>(),
    'Create Project Failure': props<{ error: string }>(),
    'Update Project': props<{ project: Project }>(),
    'Update Project Success': props<{ project: Project }>(),
    'Update Project Failure': props<{ error: string }>(),
    'Delete Project': props<{ id: string }>(),
    'Delete Project Success': props<{ id: string }>(),
    'Delete Project Failure': props<{ error: string }>(),
  },
});

export const ProjectServiceActions = createActionGroup({
  source: 'ProjectService',
  events: {
    'Trigger Project Update': props<{ project: Project }>(),
    'Trigger Project Create': props<{ project: ProjectCreate }>(),
    'Trigger Project Removal': props<{ id: string }>(),
  },
});
