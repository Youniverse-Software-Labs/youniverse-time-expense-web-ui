import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import { Project, RateType } from '../../core/model';
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { ProjectHttpService } from '../../core/http-services/project-http.service';

type State = {
  loading: boolean;
};

const initialState: State = {
  loading: false,
};
export const ProjectSignalStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Project>(),
  withMethods((store, projectHttpService = inject(ProjectHttpService)) => ({
    loadAll: rxMethod<void>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { loading: true })),
        switchMap(() =>
          projectHttpService.getAll().pipe(
            tapResponse({
              next: projects => {
                console.log('projects', projects);
                return patchState(
                  store,
                  setAllEntities(projects.filter(p => !p.archived))
                );
              },
              error: (err: HttpErrorResponse) => console.log(err),
              finalize: () => patchState(store, { loading: false }),
            })
          )
        )
      )
    ),
  })),
  withHooks({
    onInit({ loadAll }) {
      loadAll();
    },
  })
);
