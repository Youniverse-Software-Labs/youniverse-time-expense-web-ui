import { TestBed } from '@angular/core/testing';

import { ProjectStoreService } from './project-store.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectStoreService', () => {
  let service: ProjectStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(ProjectStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
