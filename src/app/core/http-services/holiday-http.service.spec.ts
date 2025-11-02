import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HolidayHttpService } from './holiday-http.service';

describe('HolidayHttpService', () => {
  let service: HolidayHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HolidayHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
