import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { SubProjectEffects } from './sub-project.effects';
import { ProjectStoreService } from '../project-store/project-store.service';
import { SubProjectHttpService } from '../../core/http-services/sub-project-http.service';

describe('SubProjectEffects', () => {
  let actions$: Observable<any>;
  let effects: SubProjectEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SubProjectEffects,
        provideMockActions(() => actions$),
        {
          provide: ProjectStoreService,
          useValue: {},
        },
        {
          provide: SubProjectHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(SubProjectEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
