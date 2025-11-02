import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import {
  removeEntity,
  setAllEntities,
  setEntity,
  updateEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { inject } from '@angular/core';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { InvoiceHttpService } from '../../core/http-services/invoice-http.service';
import { Billing } from '../../core/models/invoice/billing.models';
import { InvoiceState } from '../../core/models/invoice/invoice';

type State = {
  loading: boolean;
  updateLoading: boolean;
};

const initialState: State = {
  loading: false,
  updateLoading: false,
};
export const BillingSignalStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<Billing>(),
  withMethods((store, invoiceHttpService = inject(InvoiceHttpService)) => ({
    loadAll: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { loading: true })),
        switchMap(() =>
          invoiceHttpService.getAll().pipe(
            tapResponse({
              next: billings => {
                console.log('billings', billings);
                return patchState(store, setAllEntities(billings));
              },
              error: (err: HttpErrorResponse) => console.log(err),
              finalize: () => patchState(store, { loading: false }),
            })
          )
        )
      )
    ),
    updateBillingState: rxMethod<{
      billingId: string;
      invoiceState: InvoiceState;
    }>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { updateLoading: true })),
        switchMap(props =>
          invoiceHttpService
            .updateInvoiceState(props.billingId, props.invoiceState)
            .pipe(
              tapResponse({
                next: billing => {
                  return patchState(store, setEntity(billing));
                },
                error: (err: HttpErrorResponse) => console.log(err),
                finalize: () => patchState(store, { updateLoading: false }),
              })
            )
        )
      )
    ),
    delete: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { loading: true })),
        switchMap(id =>
          invoiceHttpService.remove(id).pipe(
            tapResponse({
              next: response => {
                console.log('deleteResponse', response);
                return patchState(store, removeEntity(id));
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
