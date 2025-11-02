import { TestBed } from '@angular/core/testing';

import { TimeExpenseService } from './time-expense.service';
import { HttpClient } from '@angular/common/http';

describe('TimeExpenseService', () => {
  let service: TimeExpenseService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: HttpClient,
          useValue: {},
        },
      ],
    });
    service = TestBed.inject(TimeExpenseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
