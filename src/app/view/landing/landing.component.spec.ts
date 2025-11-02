import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingComponent } from './landing.component';
import { provideMockStore } from '@ngrx/store/testing';
import { UserAuthService } from '../../core/services/user-auth.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('LandingComponent', () => {
  let component: LandingComponent;
  let fixture: ComponentFixture<LandingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [LandingComponent, RouterTestingModule],
      providers: [
        provideMockStore(),
        {
          provide: UserAuthService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(LandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
