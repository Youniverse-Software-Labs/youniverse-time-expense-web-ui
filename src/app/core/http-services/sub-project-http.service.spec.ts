import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { SubProjectHttpService } from './sub-project-http.service';

describe('SubProjectHttpService', () => {
  let service: SubProjectHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(SubProjectHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
