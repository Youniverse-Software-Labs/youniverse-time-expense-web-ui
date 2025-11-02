import { TestBed } from '@angular/core/testing';

import { FixedProjectHttpService } from './fixed-project-http.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('FixedProjectHttpService', () => {
  let service: FixedProjectHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FixedProjectHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
