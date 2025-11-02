import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { ProjectMemberEffects } from './project-member.effects';
import { ProjectMemberStoreService } from './project-member-store.service';
import { ProjectMemberHttpService } from '../../core/http-services/project-member-http.service';

describe('ProjectMemberEffects', () => {
  let actions$: Observable<any>;
  let effects: ProjectMemberEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProjectMemberEffects,
        provideMockActions(() => actions$),
        {
          provide: ProjectMemberStoreService,
          useValue: {},
        },
        {
          provide: ProjectMemberHttpService,
          useValue: {},
        },
      ],
    });

    effects = TestBed.inject(ProjectMemberEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
