import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeExpWrapperComponent } from './time-exp-wrapper.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { TimeExpenseService } from '../time-exp/time-expense.service';
import { NotificationService } from '../../core/notification.service';

describe('TimeExpAdminComponent', () => {
  let component: TimeExpWrapperComponent;
  let fixture: ComponentFixture<TimeExpWrapperComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TimeExpWrapperComponent, RouterTestingModule],
      providers: [
        provideMockStore(),
        {
          provide: TimeExpenseService,
          useValue: {},
        },
        {
          provide: NotificationService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(TimeExpWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
