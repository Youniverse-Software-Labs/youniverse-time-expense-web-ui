import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromCustomer from './customer.reducer';
import { Customer } from '../../core/model';

export const selectCustomerState = createFeatureSelector<fromCustomer.State>(
  fromCustomer.customerFeatureKey
);

const { selectAll, selectEntities, selectIds, selectTotal } =
  fromCustomer.customerAdapter.getSelectors();

export const selectCustomersLoading = createSelector(
  selectCustomerState,
  state => state?.loading
);

export const selectCustomerEntities = createSelector(
  selectCustomerState,
  selectEntities
);

export const selectAllCustomers = createSelector(
  selectCustomerState,
  selectAll
);

export const selectActiveCustomerId = createSelector(
  selectCustomerState,
  (state: fromCustomer.State): string | undefined => {
    return state.activeCustomerId;
  }
);

export const selectActiveCustomer = createSelector(
  selectCustomerEntities,
  selectActiveCustomerId,
  (entities, entityId): Customer | undefined => {
    if (!entityId) {
      return undefined;
    }
    return entities[entityId];
  }
);
