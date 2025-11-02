import { TestBed } from '@angular/core/testing';

import { CustomerEditService } from './customer-edit.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('CustomerEditService', () => {
  let service: CustomerEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(CustomerEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
