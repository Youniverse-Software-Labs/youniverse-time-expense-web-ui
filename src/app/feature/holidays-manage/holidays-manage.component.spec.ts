import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidaysManageComponent } from './holidays-manage.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NotificationService } from '../../core/notification.service';

describe('HolidaysMangeComponent', () => {
  let component: HolidaysManageComponent;
  let fixture: ComponentFixture<HolidaysManageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HolidaysManageComponent, RouterTestingModule],
      providers: [
        provideMockStore(),
        {
          provide: NotificationService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(HolidaysManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
