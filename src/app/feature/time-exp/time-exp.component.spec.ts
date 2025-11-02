import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeExpComponent } from './time-exp.component';
import { TimeExpenseService } from './time-expense.service';
import { NotificationService } from '../../core/notification.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('TimeExpComponent', () => {
  let component: TimeExpComponent;
  let fixture: ComponentFixture<TimeExpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TimeExpComponent],
      providers: [
        {
          provide: TimeExpenseService,
          useValue: {},
        },
        {
          provide: NotificationService,
          useValue: {},
        },
        provideMockStore(),
      ],
    });
    fixture = TestBed.createComponent(TimeExpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
