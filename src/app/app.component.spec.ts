import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import {
  MSAL_GUARD_CONFIG,
  MsalBroadcastService,
  MsalService,
} from '@azure/msal-angular';
import { UserAuthService } from './core/services/user-auth.service';
import { UserPermissionService } from './core/services/user-permission.service';
import { UtilsHttpService } from './core/utils-http.service';
import { provideMockStore } from '@ngrx/store/testing';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';

describe('AppComponent', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        {
          provide: MSAL_GUARD_CONFIG,
          useValue: '',
        },
        { provide: MsalService, useValue: {} },
        {
          provide: MsalBroadcastService,
          useValue: {},
        },
        {
          provide: UserAuthService,
          useValue: {},
        },
        {
          provide: UserPermissionService,
          useValue: {
            hasAdminPermission: () => false,
          },
        },
        {
          provide: UtilsHttpService,
          useValue: {
            getVersion: () => of('foo'),
          },
        },
        provideMockStore(),
      ],
    })
  );

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // it(`should have as title 'TimeExpenseClient'`, () => {
  //    const fixture = TestBed.createComponent(AppComponent);
  //    const app = fixture.componentInstance;
  //    expect(app.title).toEqual('TimeExpenseClient');
  //  });
});
