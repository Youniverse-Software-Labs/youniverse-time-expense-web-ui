import { TestBed } from '@angular/core/testing';

import { SubProjectEditService } from './sub-project-edit.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('SubProjectEditService', () => {
  let service: SubProjectEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockStore()],
    });
    service = TestBed.inject(SubProjectEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
