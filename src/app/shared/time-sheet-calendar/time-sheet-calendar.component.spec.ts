import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeSheetCalendarComponent } from './time-sheet-calendar.component';

describe('TimeSheetCalendarComponent', () => {
  let component: TimeSheetCalendarComponent;
  let fixture: ComponentFixture<TimeSheetCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TimeSheetCalendarComponent],
    });
    fixture = TestBed.createComponent(TimeSheetCalendarComponent);
    component = fixture.componentInstance;
    component.currentDate = new Date();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
