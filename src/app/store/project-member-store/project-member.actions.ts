import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
  ProjectMember,
  ProjectMemberCreate,
  ProjectMemberWorkingDetails,
} from '../../core/model';

export const ProjectMemberActions = createActionGroup({
  source: 'ProjectMember',
  events: {
    'Load ProjectMembers': emptyProps(),
    'Load ProjectMembers Success': props<{ projectMembers: ProjectMember[] }>(),
    'Load ProjectMembers Failure': props<{ error: string }>(),
    'Load ProjectMemberById': props<{ id: string }>(),
    'Load ProjectMemberById Success': props<{ projectMember: ProjectMember }>(),
    'Load ProjectMemberById Failure': props<{ error: string }>(),
    'Load ProjectMemberByUser': props<{ projectMember: ProjectMember }>(),
    'Create ProjectMember': props<{ projectMember: ProjectMember }>(),
    'Create ProjectMember Success': props<{ projectMember: ProjectMember }>(),
    'Create ProjectMember Failure': props<{ error: string }>(),
    'Update ProjectMember': props<{ projectMember: ProjectMember }>(),
    'Update ProjectMember Success': props<{ projectMember: ProjectMember }>(),
    'Update ProjectMember Failure': props<{ error: string }>(),
    'Delete ProjectMember': props<{ id: string }>(),
    'Delete ProjectMember Success': props<{ id: string }>(),
    'Delete ProjectMember Failure': props<{ error: string }>(),
    'Load ProjectMemberWorkingDetailsByYearById': props<{
      year: string;
      id: string;
    }>(),
    'Load ProjectMemberWorkingDetailsById': props<{ id: string }>(),
    'Load ProjectMemberWorkingDetailsById Success': props<{
      projectMemberWorkingDetails: ProjectMemberWorkingDetails;
    }>(),
    'Load ProjectMemberWorkingDetailsById Failure': props<{ error: string }>(),
  },
});

export const ProjectMemberServiceActions = createActionGroup({
  source: 'ProjectMemberService',
  events: {
    'Trigger ProjectMember Update': props<{ projectMember: ProjectMember }>(),
    'Trigger ProjectMember Create': props<{
      projectMember: ProjectMemberCreate;
    }>(),
    'Trigger ProjectMember Removal': props<{ id: string }>(),
  },
});
