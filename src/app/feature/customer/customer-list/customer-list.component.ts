import { Component, EventEmitter, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TableFilterPipe } from '../../../shared/pipes/table-filter.pipe';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { Customer, CustomerCreate } from '../../../core/model';
import { CustomerStoreService } from '../../../store/customer-store/customer-store.service';
import {
  selectAllCustomers,
  selectCustomersLoading,
} from '../../../store/customer-store/customer.selectors';
import {
  CustomerActions,
  CustomerServiceActions,
} from '../../../store/customer-store/customer.actions';

@Component({
  selector: 'tec-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    AsyncPipe,
    TableFilterPipe,
    ConfirmDirective,
  ],
})
export class CustomerListComponent {
  filterText: string;
  customers$: Observable<Customer[]>;
  loading$: Observable<boolean>;
  @Output() selectCustomer = new EventEmitter<Customer>();
  constructor(private service: CustomerStoreService, private store: Store) {
    this.filterText = '';
    this.customers$ = this.store.select(selectAllCustomers);
    this.loading$ = this.store.select(selectCustomersLoading);
    this.store.dispatch(CustomerActions.loadCustomers());
  }

  doDuplicate(customer: Customer) {
    //Remove id from customer and id from nested address by destructuring
    const { id, address, ...rest } = customer;
    const { city, country, street, zipCode } = address;
    //Combine by spread operator
    const customerClone: CustomerCreate = {
      ...rest,
      customerNumber: id,
      ...{ address: { city, country, street, zipCode } },
    };
    this.store.dispatch(
      CustomerServiceActions.triggerCustomerCreate({ customer: customerClone })
    );
  }

  doDelete(customer: Customer) {
    this.store.dispatch(
      CustomerServiceActions.triggerCustomerRemoval({ id: customer.id })
    );
  }

  doSelect(customer: Customer) {
    this.selectCustomer.emit(customer);
  }
}
