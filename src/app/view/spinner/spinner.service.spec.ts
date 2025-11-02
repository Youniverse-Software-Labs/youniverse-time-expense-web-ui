import { TestBed } from '@angular/core/testing';

import { SpinnerService } from './spinner.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('SpinnerService', () => {
  let service: SpinnerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(SpinnerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
