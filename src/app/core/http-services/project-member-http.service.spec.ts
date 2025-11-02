import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { ProjectMemberHttpService } from './project-member-http.service';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('ProjectMemberHttpService', () => {
  let service: ProjectMemberHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProjectMemberHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
