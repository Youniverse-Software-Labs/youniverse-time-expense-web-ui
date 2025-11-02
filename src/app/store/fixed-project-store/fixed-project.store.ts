import { inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import {
  addEntity,
  removeEntity,
  setAllEntities,
  setEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import {
  FixedProject,
  FixedProjectCreate,
} from '../../core/models/fixed-project';
import { FixedProjectHttpService } from '../../core/http-services/fixed-project-http.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Utilities } from '../../core/utilities';
import { environment } from '../../../environments/environment';

type State = {
  activeId: string | null;
  active: FixedProject | null;
  creatingFixedProject: boolean;
  deletingFixedProject: boolean;
  loadingFixedProject: boolean;
  loadingFixedProjects: boolean;
  updatingFixedProject: boolean;
};

const initialState: State = {
  activeId: null,
  active: null,
  creatingFixedProject: false,
  deletingFixedProject: false,
  loadingFixedProject: false,
  loadingFixedProjects: false,
  updatingFixedProject: false,
};
export const FixedProjectStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<FixedProject>(),
  withMethods(
    (
      store,
      fixedProjectHttpService = inject(FixedProjectHttpService),
      http = inject(HttpClient)
    ) => ({
      setActiveId(activeId: string) {
        const active = store.entityMap()[activeId];
        if (active) {
          patchState(store, {
            activeId,
            active: active,
          });
        } else {
          this.loadById(activeId);
        }
      },
      loadAllByProjectId: rxMethod<string>(
        pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, { loadingFixedProjects: true })),
          switchMap(projectId =>
            http
              .get<FixedProject[]>(
                `${environment.apiUrl}/fixprice?projectId=${projectId}`
              )
              .pipe(
                tapResponse({
                  next: fixedProjects => {
                    console.log('fix', fixedProjects);
                    return patchState(store, setAllEntities(fixedProjects));
                  },
                  error: (err: HttpErrorResponse) => console.log(err),
                  finalize: () =>
                    patchState(store, { loadingFixedProjects: false }),
                })
              )
          )
        )
      ),
      loadById: rxMethod<string>(
        pipe(
          debounceTime(300),
          tap(() => patchState(store, { loadingFixedProject: true })),
          switchMap((id: string) =>
            fixedProjectHttpService.get(id).pipe(
              tapResponse({
                next: (fixedProject: FixedProject) =>
                  patchState(store, {
                    active: fixedProject,
                    activeId: fixedProject.id,
                  }),
                error: (err: HttpErrorResponse) => console.log(err),
                finalize: () =>
                  patchState(store, { loadingFixedProject: false }),
              })
            )
          )
        )
      ),
      create: rxMethod<FixedProjectCreate>(
        pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, { deletingFixedProject: true })),
          switchMap((fixedProjectCreate: FixedProjectCreate) =>
            fixedProjectHttpService
              .create({
                ...fixedProjectCreate,
                startDate: Utilities.dateToInstant(
                  fixedProjectCreate.startDate
                ),
              })
              .pipe(
                tapResponse({
                  next: (fixedProject: FixedProject) => {
                    patchState(store, addEntity(fixedProject));
                  },
                  error: (err: HttpErrorResponse) => console.log(err),
                  finalize: () =>
                    patchState(store, { deletingFixedProject: false }),
                })
              )
          )
        )
      ),
      delete: rxMethod<string>(
        pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, { deletingFixedProject: true })),
          switchMap((id: string) =>
            fixedProjectHttpService.remove(id).pipe(
              tapResponse({
                next: () => {
                  patchState(store, removeEntity(id));
                },
                error: (err: HttpErrorResponse) => console.log(err),
                finalize: () =>
                  patchState(store, {
                    deletingFixedProject: false,
                  }),
              })
            )
          )
        )
      ),
      reset: rxMethod<void>(
        pipe(
          distinctUntilChanged(),
          tap(() => patchState(store, setAllEntities([] as FixedProject[])))
        )
      ),
      update: rxMethod<FixedProject>(
        pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, { updatingFixedProject: true })),
          switchMap((fixedProject: FixedProject) =>
            fixedProjectHttpService
              .update({
                ...fixedProject,
                startDate: Utilities.dateToInstant(fixedProject.startDate),
              })
              .pipe(
                tapResponse({
                  next: (fixedProject: FixedProject) => {
                    patchState(store, setEntity(fixedProject));
                    // notificationService.success(
                    //   translate('employee.updateSuccess')
                    // );
                  },
                  error: (err: HttpErrorResponse) => console.log(err),
                  finalize: () =>
                    patchState(store, {
                      updatingFixedProject: false,
                    }),
                })
              )
          )
        )
      ),
    })
  )
);
