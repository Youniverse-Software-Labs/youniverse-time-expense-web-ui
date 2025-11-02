import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidaysComponent } from './holidays.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NotificationService } from '../../core/notification.service';

describe('HolidayComponent', () => {
  let component: HolidaysComponent;
  let fixture: ComponentFixture<HolidaysComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HolidaysComponent, RouterTestingModule],
      providers: [
        provideMockStore(),
        {
          provide: NotificationService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(HolidaysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
