import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TimeExpenseHttpService } from './time-expense-http.service';

describe('TimeExpenseHttpService', () => {
  let service: TimeExpenseHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TimeExpenseHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
