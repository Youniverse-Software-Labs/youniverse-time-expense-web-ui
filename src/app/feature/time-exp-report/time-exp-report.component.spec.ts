import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeExpReportComponent } from './time-exp-report.component';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../core/notification.service';
import { of } from 'rxjs';

describe('TimeExpAdminComponent', () => {
  let component: TimeExpReportComponent;
  let fixture: ComponentFixture<TimeExpReportComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TimeExpReportComponent],
      providers: [
        {
          provide: HttpClient,
          useValue: {
            get: () => of(),
          },
        },
        {
          provide: NotificationService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(TimeExpReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
