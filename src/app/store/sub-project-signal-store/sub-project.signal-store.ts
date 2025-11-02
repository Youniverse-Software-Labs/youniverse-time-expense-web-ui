import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import { SubProject } from '../../core/model';
import { inject } from '@angular/core';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { SubProjectHttpService } from '../../core/http-services/sub-project-http.service';

type State = {
  loading: boolean;
};

const initialState: State = {
  loading: false,
};

export const SubProjectSignalStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<SubProject>(),
  withMethods(
    (store, subProjectHttpService = inject(SubProjectHttpService)) => ({
      loadAll: rxMethod<void>(
        pipe(
          debounceTime(300),
          tap(() => patchState(store, { loading: true })),
          switchMap(() =>
            subProjectHttpService.getAll().pipe(
              tapResponse({
                next: subProjects => {
                  console.log('subProjects', subProjects);
                  return patchState(store, setAllEntities(subProjects));
                },
                error: (err: HttpErrorResponse) => console.log(err),
                finalize: () => patchState(store, { loading: false }),
              })
            )
          )
        )
      ),
    })
  ),
  withHooks({
    onInit({ loadAll }) {
      loadAll();
    },
  })
);
