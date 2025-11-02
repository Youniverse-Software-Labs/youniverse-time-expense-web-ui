import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { HolidayEffects } from './holiday.effects';
import { HolidayStoreService } from './holiday-store.service';
import { UtilsHttpService } from '../../core/utils-http.service';
import { HolidayHttpService } from '../../core/http-services/holiday-http.service';

describe('HolidayEffects', () => {
  let actions$: Observable<any>;
  let effects: HolidayEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        HolidayEffects,
        provideMockActions(() => actions$),
        {
          provide: HolidayStoreService,
          useValue: {},
        },
        {
          provide: HolidayHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(HolidayEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
