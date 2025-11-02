import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { CustomerCreate } from '../../core/model';
import { CustomerServiceActions } from './customer.actions';

@Injectable({
  providedIn: 'root',
})
export class CustomerStoreService {
  constructor(private readonly store: Store) {}

  //Store action triggers
  create(screeningEvent: CustomerCreate): void {
    this.store.dispatch(
      CustomerServiceActions.triggerCustomerCreate({ customer: screeningEvent })
    );
  }

  delete(id: string): void {
    this.store.dispatch(
      CustomerServiceActions.triggerCustomerRemoval({ id: id })
    );
  }

  duplicate(id: string, screeningEvent: CustomerCreate): void {
    //Remove id from customer and id from nested address by destructuring
    const { address, ...rest } = screeningEvent;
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
  update(id: string, screeningEvent: CustomerCreate): void {
    this.store.dispatch(
      CustomerServiceActions.triggerCustomerUpdate({
        customer: {
          ...screeningEvent,
          id: id,
        },
      })
    );
  }
}
