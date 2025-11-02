import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeExpenseSelectorComponent } from './time-expense-selector.component';
import { TimeExpenseHttpService } from '../core/http-services/time-expense-http.service';

describe('TimeExpenseSelectorComponent', () => {
  let component: TimeExpenseSelectorComponent;
  let fixture: ComponentFixture<TimeExpenseSelectorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TimeExpenseSelectorComponent],
      providers: [
        {
          provide: TimeExpenseHttpService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(TimeExpenseSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
