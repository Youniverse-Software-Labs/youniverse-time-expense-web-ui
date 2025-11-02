import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { CustomerActions, CustomerServiceActions } from './customer.actions';
import { Customer } from '../../core/model';
import { enteredCustomerEdit } from '../../feature/customer/customer-edit/customer-edit.actions';

export const customerFeatureKey = 'customer';

export interface State extends EntityState<Customer> {
  loading: boolean;
  activeCustomerId: string | undefined;
}

export function getCustomerId(customer: Customer): string {
  return customer.id;
}

export const customerAdapter: EntityAdapter<Customer> =
  createEntityAdapter<Customer>();

export const initialState: State = customerAdapter.getInitialState({
  activeCustomerId: undefined,
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(CustomerActions.loadCustomers, (state): State => {
    return { ...state, loading: true };
  }),
  on(CustomerActions.loadCustomerById, (state): State => {
    return {
      ...state,
      loading: true,
    };
  }),
  on(CustomerActions.loadCustomersSuccess, (state: State, action): State => {
    return customerAdapter.setAll(action.customers, {
      ...state,
      loading: false,
    });
  }),
  on(CustomerActions.loadCustomersFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(CustomerActions.loadCustomerByIdSuccess, (state: State, action): State => {
    return customerAdapter.addOne(action.customer, {
      ...state,
      loading: false,
    });
  }),
  on(CustomerActions.loadCustomerByIdFailure, (state): State => {
    return {
      ...state,
      loading: false,
    };
  }),
  //MODIFYING ACTIONS
  on(enteredCustomerEdit, (state: State, action) => {
    return {
      ...state,
      activeCustomerId: action.id,
      loading: false,
    };
  }),
  on(CustomerActions.updateCustomer, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(CustomerActions.updateCustomerSuccess, (state: State, action): State => {
    return customerAdapter.setOne(action.customer, {
      ...state,
      loading: false,
    });
  }),
  on(CustomerActions.updateCustomerFailure, (state: State): State => {
    return { ...state, loading: false };
  }),
  on(CustomerActions.createCustomer, (state: State): State => {
    return { ...state, loading: true };
  }),
  on(CustomerActions.createCustomerSuccess, (state: State, action): State => {
    return customerAdapter.addOne(action.customer, {
      ...state,
      loading: false,
    });
  }),
  on(CustomerActions.createCustomerFailure, (state: State): State => {
    return { ...state, loading: false };
  }),
  on(CustomerActions.deleteCustomerSuccess, (state: State, action): State => {
    return customerAdapter.removeOne(action.id, {
      ...state,
      loading: false,
    });
  }),
  on(CustomerActions.deleteCustomerFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(CustomerServiceActions.triggerCustomerRemoval, (state): State => {
    return { ...state, loading: true };
  }),
  on(CustomerServiceActions.triggerCustomerUpdate, (state): State => {
    return { ...state, loading: true };
  }),
  on(CustomerServiceActions.triggerCustomerCreate, (state): State => {
    return { ...state, loading: true };
  })
);

export const customerFeature = createFeature({
  name: customerFeatureKey,
  reducer,
});
