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
import { ProjectActions, ProjectServiceActions } from './project.actions';
import { Router } from '@angular/router';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { ProjectHttpService } from '../../core/http-services/project-http.service';

@Injectable()
export class ProjectEffects {
  readonly #projectHttpService = inject(ProjectHttpService);
  readonly actions$ = inject(Actions);
  readonly router = inject(Router);

  /*BROWSER BACK TRIGGER*/
  browserBack$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(
          ProjectActions.updateProjectSuccess,
          ProjectActions.createProjectSuccess,
          ProjectActions.deleteProjectSuccess
        ),
        tap(() => {
          this.router.navigate(['/projects']);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );
  /*READ OPERATIONS*/
  loadProjects$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ProjectActions.loadProjects),
      switchMap(() =>
        this.#projectHttpService.getAll().pipe(
          map(projects => ProjectActions.loadProjectsSuccess({ projects })),
          catchError(error => of(ProjectActions.loadProjectsFailure({ error })))
        )
      )
    );
  });

  loadProjectById$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ProjectActions.loadProjectById),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#projectHttpService.get(params?.id).pipe(
          map(project => {
            return ProjectActions.loadProjectByIdSuccess({ project });
          }),
          catchError(error =>
            of(ProjectActions.loadProjectByIdFailure({ error }))
          )
        )
      )
    );
  });

  /*CRUD MODIFY OPERATIONS*/
  createProject$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ProjectServiceActions.triggerProjectCreate),
      filter(params => neitherNullNorUndefined(params?.project)),
      switchMap(params =>
        this.#projectHttpService.create(params?.project).pipe(
          map(project => ProjectActions.createProjectSuccess({ project })),
          catchError(error =>
            of(ProjectActions.createProjectFailure({ error }))
          )
        )
      )
    );
  });
  deleteProject$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ProjectServiceActions.triggerProjectRemoval),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#projectHttpService.remove(params?.id).pipe(
          map(() => ProjectActions.deleteProjectSuccess({ id: params?.id })),
          catchError(error =>
            of(ProjectActions.deleteProjectFailure({ error }))
          )
        )
      )
    );
  });

  updateProject$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(ProjectServiceActions.triggerProjectUpdate),
      filter(
        params =>
          neitherNullNorUndefined(params?.project) &&
          neitherNullNorUndefined(params?.project?.id)
      ),
      switchMap(params => {
        const updateProject$ = this.#projectHttpService.update(params?.project);
        const updateProjectLeads$ = this.#projectHttpService.updateProjectLeads(
          params?.project?.id,
          params?.project?.projectLeads
        );
        return forkJoin([updateProject$, updateProjectLeads$]).pipe(
          switchMap(([updatedProject, updatedProjectLeads]) => {
            return of(
              ProjectActions.updateProjectSuccess({ project: updatedProject })
            );
          }),
          catchError(error =>
            of(ProjectActions.updateProjectFailure({ error }))
          )
        );
      })
    );
  });
}
