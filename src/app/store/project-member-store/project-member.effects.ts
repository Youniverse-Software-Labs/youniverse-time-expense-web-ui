import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  catchError,
  filter,
  ignoreElements,
  map,
  switchMap,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import {
  ProjectMemberActions,
  ProjectMemberServiceActions,
} from './project-member.actions';
import { Router } from '@angular/router';
import { Utilities } from '../../core/utilities';
import { ProjectMember, ProjectMemberWorkingDetails } from '../../core/model';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { ProjectMemberHttpService } from '../../core/http-services/project-member-http.service';

@Injectable()
export class ProjectMemberEffects {
  readonly #projectMemberHttpService = inject(ProjectMemberHttpService);
  readonly #actions$ = inject(Actions);
  readonly #router = inject(Router);

  /*BROWSER BACK TRIGGER*/
  browserBack$ = createEffect(
    () => {
      return this.#actions$.pipe(
        ofType(
          ProjectMemberActions.updateProjectMemberSuccess,
          ProjectMemberActions.deleteProjectMemberSuccess,
          ProjectMemberActions.createProjectMemberSuccess
        ),
        tap(() => {
          this.#router.navigate(['/project-members']);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );

  /*READ OPERATIONS*/
  loadProjectMembers$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(ProjectMemberActions.loadProjectMembers),
      switchMap(() =>
        this.#projectMemberHttpService.getAll().pipe(
          map(projectMembers =>
            projectMembers.map(projectMember => ({
              ...projectMember,
              startDate: Utilities.instantToDate(projectMember.startDate),
              dailyHoursToWork: Utilities.minutesToHHMM(
                projectMember.dailyMinutesToWork
              ),
            }))
          ),
          map(projectMembers =>
            ProjectMemberActions.loadProjectMembersSuccess({ projectMembers })
          ),
          catchError(error =>
            of(ProjectMemberActions.loadProjectMembersFailure({ error }))
          )
        )
      )
    )
  );

  loadProjectMemberById$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(ProjectMemberActions.loadProjectMemberById),
      switchMap(action =>
        this.#projectMemberHttpService.get(action.id).pipe(
          map(projectMember => ({
            ...projectMember,
            startDate: Utilities.instantToDate(projectMember.startDate),
            dailyHoursToWork: Utilities.minutesToHHMM(
              projectMember.dailyMinutesToWork
            ),
          })),
          map((projectMember: ProjectMember) =>
            ProjectMemberActions.loadProjectMemberByIdSuccess({
              projectMember,
            })
          ),
          catchError(error =>
            of(ProjectMemberActions.loadProjectMemberByIdFailure({ error }))
          )
        )
      )
    )
  );

  loadProjectMemberWorkingDetailsByYearById$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(ProjectMemberActions.loadProjectMemberWorkingDetailsByYearById),
      switchMap(action =>
        this.#projectMemberHttpService
          .getProjectMemberWorkingDetailsYear(action.year, action.id)
          .pipe(
            map((projectMemberWorkingDetails: ProjectMemberWorkingDetails) =>
              ProjectMemberActions.loadProjectMemberWorkingDetailsByIdSuccess({
                projectMemberWorkingDetails,
              })
            ),
            catchError(error =>
              of(
                ProjectMemberActions.loadProjectMemberWorkingDetailsByIdFailure(
                  {
                    error,
                  }
                )
              )
            )
          )
      )
    )
  );

  /*CRUD MODIFY OPERATIONS*/
  createProjectMember$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(ProjectMemberServiceActions.triggerProjectMemberCreate),
      filter(params => neitherNullNorUndefined(params?.projectMember)),
      map(params => ({
        projectMember: {
          ...params.projectMember,
          startDate: Utilities.dateToInstant(params.projectMember.startDate),
        },
      })),
      switchMap(params =>
        this.#projectMemberHttpService.create(params?.projectMember).pipe(
          map(projectMember =>
            ProjectMemberActions.createProjectMemberSuccess({ projectMember })
          ),
          catchError(error =>
            of(ProjectMemberActions.createProjectMemberFailure({ error }))
          )
        )
      )
    );
  });
  deleteProjectMember$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(ProjectMemberServiceActions.triggerProjectMemberRemoval),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#projectMemberHttpService.remove(params?.id).pipe(
          map(() =>
            ProjectMemberActions.deleteProjectMemberSuccess({ id: params?.id })
          ),
          catchError(error =>
            of(ProjectMemberActions.deleteProjectMemberFailure({ error }))
          )
        )
      )
    );
  });
  updateProjectMember$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(ProjectMemberServiceActions.triggerProjectMemberUpdate),
      filter(
        params =>
          neitherNullNorUndefined(params?.projectMember) &&
          neitherNullNorUndefined(params?.projectMember?.id)
      ),
      map(params => ({
        projectMember: {
          ...params.projectMember,
          startDate: Utilities.dateToInstant(params.projectMember.startDate),
        },
      })),
      switchMap(action =>
        this.#projectMemberHttpService.update(action.projectMember).pipe(
          map(projectMember =>
            ProjectMemberActions.updateProjectMemberSuccess({ projectMember })
          ),
          catchError(error =>
            of(ProjectMemberActions.updateProjectMemberFailure({ error }))
          )
        )
      )
    )
  );
}
