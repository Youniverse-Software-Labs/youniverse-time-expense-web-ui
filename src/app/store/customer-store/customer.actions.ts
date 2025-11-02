import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Customer, CustomerCreate } from '../../core/model';

export const CustomerActions = createActionGroup({
  source: 'Customer',
  events: {
    'Load Customers': emptyProps(),
    'Load Customers Success': props<{ customers: Customer[] }>(),
    'Load Customers Failure': props<{ error: Error }>(),
    'Load CustomerById': props<{ id: string }>(),
    'Load CustomerById Success': props<{ customer: Customer }>(),
    'Load CustomerById Failure': props<{ error: Error }>(),
    'Create Customer': props<{ customer: Customer }>(),
    'Create Customer Success': props<{ customer: Customer }>(),
    'Create Customer Failure': props<{ error: Error }>(),
    'Update Customer': props<{ customer: Customer }>(),
    'Update Customer Success': props<{ customer: Customer }>(),
    'Update Customer Failure': props<{ error: Error }>(),
    'Delete Customer': props<{ id: string }>(),
    'Delete Customer Success': props<{ id: string }>(),
    'Delete Customer Failure': props<{ error: Error }>(),
  },
});
export const CustomerServiceActions = createActionGroup({
  source: 'CustomerService',
  events: {
    'Trigger Customer Update': props<{ customer: Customer }>(),
    'Trigger Customer Create': props<{ customer: CustomerCreate }>(),
    'Trigger Customer Removal': props<{ id: string }>(),
  },
});
