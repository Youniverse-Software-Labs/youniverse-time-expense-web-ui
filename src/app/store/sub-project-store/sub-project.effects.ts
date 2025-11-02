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
import { forkJoin, of } from 'rxjs';
import {
  SubProjectActions,
  SubProjectServiceActions,
} from './sub-project.actions';
import { Router } from '@angular/router';
import { SubProject } from '../../core/model';
import { Utilities } from '../../core/utilities';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { SubProjectHttpService } from '../../core/http-services/sub-project-http.service';

@Injectable()
export class SubProjectEffects {
  readonly #subProjectHttpService = inject(SubProjectHttpService);
  readonly #actions$ = inject(Actions);
  readonly #router = inject(Router);

  importSubProject(subProject: SubProject) {
    return {
      ...subProject,
      startDate: Utilities.instantToDate(subProject.startDate),
      endDate: subProject.endDate
        ? Utilities.instantToDate(subProject.endDate)
        : '',
    };
  }

  importSubProjects(subProjects: SubProject[]) {
    return {
      subProjects: subProjects.map(this.importSubProject),
    };
  }

  /*BROWSER BACK TRIGGER*/
  browserBackProjectId$ = createEffect(
    () => {
      return this.#actions$.pipe(
        ofType(
          SubProjectActions.createSubProjectSuccess,
          SubProjectActions.updateSubProjectSuccess
        ),
        filter(params => neitherNullNorUndefined(params?.subProject)),
        filter(params =>
          neitherNullNorUndefined(params?.subProject?.projectId)
        ),
        tap(params => {
          this.#router.navigate(['/projects', params?.subProject?.projectId]);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );
  browserBack$ = createEffect(
    () => {
      return this.#actions$.pipe(
        ofType(SubProjectActions.deleteSubProjectSuccess),
        tap(() => {
          this.#router.navigate(['/projects']);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );

  /*READ OPERATIONS*/
  loadSubProjectById$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(SubProjectActions.loadSubProjectById),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#subProjectHttpService.get(params?.id).pipe(
          map(subProject => this.importSubProject(subProject)),
          map(convertedSubProject =>
            SubProjectActions.loadSubProjectByIdSuccess({
              subProject: convertedSubProject,
            })
          ),
          catchError(error =>
            of(SubProjectActions.loadSubProjectByIdFailure({ error }))
          )
        )
      )
    )
  );

  loadSubProjectsByProjectId$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(SubProjectActions.loadSubProjectsByProjectId),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#subProjectHttpService.getSubProjectsByProjectId(params?.id).pipe(
          map(subProjects => this.importSubProjects(subProjects)),
          map(convertedSubProjects =>
            SubProjectActions.loadSubProjectsByProjectIdSuccess(
              convertedSubProjects
            )
          ),
          catchError(error =>
            of(SubProjectActions.loadSubProjectsByProjectIdFailure({ error }))
          )
        )
      )
    )
  );

  loadSubProjects$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(SubProjectActions.loadSubProjects),
      switchMap(() =>
        this.#subProjectHttpService.getAll().pipe(
          map(subProjects =>
            SubProjectActions.loadSubProjectsSuccess(
              this.importSubProjects(subProjects)
            )
          ),
          catchError(error =>
            of(SubProjectActions.loadSubProjectsFailure({ error }))
          )
        )
      )
    )
  );

  /*CRUD MODIFY OPERATIONS*/
  createSubProject$ = createEffect(() =>
    this.#actions$.pipe(
      ofType(SubProjectServiceActions.triggerSubProjectCreate),
      filter(params => neitherNullNorUndefined(params?.subProject)),
      switchMap(params => {
        const subProject = {
          ...params.subProject,
          startDate: Utilities.dateToInstant(params.subProject.startDate),
          endDate: params.subProject.endDate
            ? Utilities.dateToInstant(params.subProject.endDate)
            : '',
        };
        return this.#subProjectHttpService.create(subProject).pipe(
          map(createdSubProject =>
            SubProjectActions.createSubProjectSuccess({
              subProject: createdSubProject,
            })
          ),
          catchError(error =>
            of(SubProjectActions.createSubProjectFailure({ error }))
          )
        );
      })
    )
  );
  deleteSubProject$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(SubProjectServiceActions.triggerSubProjectRemoval),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#subProjectHttpService.remove(params?.id).pipe(
          map(() =>
            SubProjectActions.deleteSubProjectSuccess({ id: params?.id })
          ),
          catchError(error =>
            of(SubProjectActions.deleteSubProjectFailure({ error }))
          )
        )
      )
    );
  });

  updateSubProject$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(SubProjectServiceActions.triggerSubProjectUpdate),
      filter(
        params =>
          neitherNullNorUndefined(params?.subProject) &&
          neitherNullNorUndefined(params?.subProject?.id)
      ),
      switchMap(params => {
        const updatedSubProject: SubProject = {
          ...params.subProject,
          startDate: Utilities.dateToInstant(params.subProject.startDate),
          endDate: params.subProject.endDate
            ? Utilities.dateToInstant(params.subProject.endDate)
            : '',
        };
        const updateSubProject$ =
          this.#subProjectHttpService.update(updatedSubProject);
        const updateSubProjectMemberRates$ =
          this.#subProjectHttpService.updateSubProjectMembers(
            params.subProject.id,
            params.subProject.projectMembers
          );
        return forkJoin([updateSubProject$, updateSubProjectMemberRates$]).pipe(
          switchMap(([updateSubProject, updateSubProjectMemberRates$]) => {
            return of(
              SubProjectActions.updateSubProjectSuccess({
                subProject: updateSubProject,
              })
            );
          }),
          catchError(error =>
            of(SubProjectActions.updateSubProjectFailure({ error }))
          )
        );
      })
    );
  });
}
