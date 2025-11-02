import { TestBed } from '@angular/core/testing';

import { ProjectHttpService } from './project-http.service';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('ProjectHttpService', () => {
  let service: ProjectHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProjectHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
