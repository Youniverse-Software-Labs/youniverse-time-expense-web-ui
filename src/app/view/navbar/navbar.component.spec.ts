import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarComponent } from './navbar.component';
import { MsalService } from '@azure/msal-angular';
import { UserPermissionService } from '../../core/services/user-permission.service';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NavbarComponent, RouterTestingModule],
      providers: [
        {
          provide: MsalService,
          useValue: {
            instance: {
              getActiveAccount: jest.fn,
            },
          },
        },
        {
          provide: UserPermissionService,
          useValue: {
            hasAdminPermission: jest.fn(),
          },
        },
        provideMockStore(),
      ],
    });
    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
