import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { TimeExpenseEffects } from './time-expense.effects';
import { TimeExpenseStoreService } from './time-expense-store.service';
import { UtilsHttpService } from '../../core/utils-http.service';
import { TimeExpenseHttpService } from '../../core/http-services/time-expense-http.service';

describe('TimeExpenseEffects', () => {
  let actions$: Observable<any>;
  let effects: TimeExpenseEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TimeExpenseEffects,
        provideMockActions(() => actions$),
        {
          provide: TimeExpenseStoreService,
          useValue: {},
        },
        {
          provide: TimeExpenseHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(TimeExpenseEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
