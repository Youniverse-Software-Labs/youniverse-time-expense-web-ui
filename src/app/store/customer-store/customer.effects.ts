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
import { CustomerActions, CustomerServiceActions } from './customer.actions';
import { Utilities } from '../../core/utilities';
import { Customer } from '../../core/model';
import { neitherNullNorUndefined } from '../../core/null-or-undefined';
import { Router } from '@angular/router';
import { CustomerHttpService } from '../../core/http-services/customer-http.service';

@Injectable()
export class CustomerEffects {
  readonly #customerHttpService = inject(CustomerHttpService);
  readonly #actions$ = inject(Actions);
  readonly #router = inject(Router);

  /*BROWSER BACK TRIGGER*/
  browserBack$ = createEffect(
    () => {
      return this.#actions$.pipe(
        ofType(
          CustomerActions.updateCustomerSuccess,
          CustomerActions.deleteCustomerSuccess,
          CustomerActions.createCustomerSuccess
        ),
        tap(() => {
          this.#router.navigate(['/customers']);
        }),
        ignoreElements()
      );
    },
    { dispatch: false }
  );

  /*READ OPERATIONS*/
  loadCustomers$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(CustomerActions.loadCustomers),
      switchMap(() =>
        this.#customerHttpService.getAll().pipe(
          map(customers =>
            CustomerActions.loadCustomersSuccess({
              customers: customers.map(customer => ({
                ...customer,
                customerSince: Utilities.instantToDate(customer.customerSince),
              })),
            })
          ),
          catchError(error =>
            of(CustomerActions.loadCustomersFailure({ error }))
          )
        )
      )
    );
  });

  loadCustomerById = createEffect(() =>
    this.#actions$.pipe(
      ofType(CustomerActions.loadCustomerById),
      switchMap(action =>
        this.#customerHttpService.get(action.id).pipe(
          map(customer => ({
            ...customer,
            customerSince: Utilities.instantToDate(customer.customerSince),
          })),
          map((customer: Customer) =>
            CustomerActions.loadCustomerByIdSuccess({
              customer,
            })
          ),
          catchError(error =>
            of(CustomerActions.loadCustomerByIdFailure({ error }))
          )
        )
      )
    )
  );

  /*CRUD MODIFY OPERATIONS*/
  createCustomer$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(CustomerServiceActions.triggerCustomerCreate),
      filter(params => neitherNullNorUndefined(params?.customer)),
      switchMap(params =>
        this.#customerHttpService
          .create({
            ...params.customer,
            customerSince: Utilities.dateToInstant(
              params.customer.customerSince
            ),
          })
          .pipe(
            map(customer => {
              return CustomerActions.createCustomerSuccess({
                customer,
              });
            }),
            catchError(error =>
              of(CustomerActions.createCustomerFailure({ error }))
            )
          )
      )
    );
  });
  deleteCustomer$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(CustomerServiceActions.triggerCustomerRemoval),
      filter(params => neitherNullNorUndefined(params?.id)),
      switchMap(params =>
        this.#customerHttpService.remove(params?.id).pipe(
          map(() => CustomerActions.deleteCustomerSuccess({ id: params?.id })),
          catchError(error =>
            of(CustomerActions.deleteCustomerFailure({ error }))
          )
        )
      )
    );
  });

  updateCustomer$ = createEffect(() => {
    return this.#actions$.pipe(
      ofType(CustomerServiceActions.triggerCustomerUpdate),
      filter(
        params =>
          neitherNullNorUndefined(params?.customer) &&
          neitherNullNorUndefined(params?.customer?.id)
      ),
      switchMap(params =>
        this.#customerHttpService
          .update({
            ...params.customer,
            customerSince: Utilities.dateToInstant(
              params.customer.customerSince
            ),
          })
          .pipe(
            map(customer => {
              return CustomerActions.updateCustomerSuccess({
                customer: customer,
              });
            }),
            catchError(error =>
              of(CustomerActions.updateCustomerFailure({ error }))
            )
          )
      )
    );
  });
}
