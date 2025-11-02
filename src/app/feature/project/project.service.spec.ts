import { TestBed } from '@angular/core/testing';

import { ProjectService } from './project.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('ProjectEditService', () => {
  let service: ProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(ProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
