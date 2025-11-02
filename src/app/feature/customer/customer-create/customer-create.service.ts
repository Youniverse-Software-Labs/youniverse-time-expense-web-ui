import { Injectable } from '@angular/core';
import { CustomerStoreService } from '../../../store/customer-store/customer-store.service';
import { CustomerCreate } from '../../../core/model';

@Injectable()
export class CustomerCreateFacadeService {
  constructor(private readonly common: CustomerStoreService) {}

  create(customer: CustomerCreate): void {
    this.common.create(customer);
  }
}
