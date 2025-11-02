import { TestBed } from '@angular/core/testing';

import { ProjectMemberEditService } from './project-member-edit.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectMemberEditService', () => {
  let service: ProjectMemberEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(ProjectMemberEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
