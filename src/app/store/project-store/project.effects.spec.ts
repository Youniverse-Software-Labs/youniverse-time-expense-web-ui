import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { ProjectEffects } from './project.effects';
import { ProjectStoreService } from './project-store.service';
import { UtilsHttpService } from '../../core/utils-http.service';
import { ProjectHttpService } from '../../core/http-services/project-http.service';

describe('ProjectEffects', () => {
  let actions$: Observable<any>;
  let effects: ProjectEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProjectEffects,
        provideMockActions(() => actions$),
        {
          provide: ProjectStoreService,
          useValue: {},
        },
        {
          provide: ProjectHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(ProjectEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
