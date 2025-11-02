import { TestBed } from '@angular/core/testing';

import { ProjectMemberStoreService } from './project-member-store.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectMemberStoreService', () => {
  let service: ProjectMemberStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(ProjectMemberStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
