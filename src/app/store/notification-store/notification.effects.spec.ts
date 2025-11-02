import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { NotificationEffects } from './notification.effects';
import { UtilsHttpService } from '../../core/utils-http.service';

describe('NotificationEffects', () => {
  let actions$: Observable<any>;
  let effects: NotificationEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        NotificationEffects,
        provideMockActions(() => actions$),
        {
          provide: UtilsHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(NotificationEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
