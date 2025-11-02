import { TestBed } from '@angular/core/testing';

import { CustomerStoreService } from './customer-store.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('CustomerService', () => {
  let service: CustomerStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(CustomerStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
