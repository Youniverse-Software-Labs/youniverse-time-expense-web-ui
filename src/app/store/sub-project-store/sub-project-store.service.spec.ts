import { TestBed } from '@angular/core/testing';

import { SubProjectStoreService } from './sub-project-store.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('CustomerService', () => {
  let service: SubProjectStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(SubProjectStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
