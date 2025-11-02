import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { CustomerEffects } from './customer.effects';
import { CustomerStoreService } from './customer-store.service';
import { CustomerHttpService } from '../../core/http-services/customer-http.service';

describe('CustomerEffects', () => {
  let actions$: Observable<any>;
  let effects: CustomerEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CustomerEffects,
        provideMockActions(() => actions$),
        {
          provide: CustomerStoreService,
          useValue: {},
        },
        {
          provide: CustomerHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(CustomerEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
