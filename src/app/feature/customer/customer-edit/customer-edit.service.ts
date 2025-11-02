import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveCustomer } from '../../../store/customer-store/customer.selectors';
import { CustomerStoreService } from '../../../store/customer-store/customer-store.service';
import { enteredCustomerEdit } from './customer-edit.actions';
import { CustomerActions } from '../../../store/customer-store/customer.actions';
import { CustomerCreate } from '../../../core/model';

@Injectable({
  providedIn: 'root',
})
export class CustomerEditService {
  private _activeCustomerId?: string;
  activeCustomer$ = this.store.select(selectActiveCustomer);

  constructor(
    private readonly store: Store,
    private readonly common: CustomerStoreService
  ) {}

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredCustomerEdit({ id }));
      this.store.dispatch(CustomerActions.loadCustomerById({ id }));
      this._activeCustomerId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: CustomerCreate): void {
    if (this._activeCustomerId) {
      this.common.update(this._activeCustomerId, item);
    }
  }

  create(item: CustomerCreate): void {
    if (item) {
      this.common.create(item);
    }
  }
}
