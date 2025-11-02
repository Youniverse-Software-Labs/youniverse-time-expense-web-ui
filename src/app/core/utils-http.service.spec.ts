import { TestBed } from '@angular/core/testing';

import { UtilsHttpService } from './utils-http.service';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('UtilsHttpService', () => {
  let service: UtilsHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UtilsHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
