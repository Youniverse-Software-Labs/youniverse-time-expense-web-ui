import { Component, Inject, OnInit } from '@angular/core';
import {
  MSAL_GUARD_CONFIG,
  MsalBroadcastService,
  MsalGuardConfiguration,
  MsalService,
} from '@azure/msal-angular';
import { InteractionStatus } from '@azure/msal-browser';
import localeDe from '@angular/common/locales/de';
import { filter, firstValueFrom, Observable, Subject, takeUntil } from 'rxjs';
import { environment } from '../environments/environment';
import { UserAuthService } from './core/services/user-auth.service';
import { ServiceVersion } from './core/model';
import { UtilsHttpService } from './core/utils-http.service';
import { NavbarComponent } from './view/navbar/navbar.component';
import { SpinnerComponent } from './view/spinner/spinner.component';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { UserPermissionService } from './core/services/user-permission.service';
import { selectUser } from './store/user-store/user.selectors';
import { selectUserProjectMember } from './store/project-member-store/project-member.selectors';
import { UserActions } from './store/user-store/user.actions';
import { registerLocaleData } from '@angular/common';

registerLocaleData(localeDe);

@Component({
  selector: 'tec-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [NavbarComponent, SpinnerComponent, RouterModule],
})
export class AppComponent implements OnInit {
  private readonly _destroying$ = new Subject<void>();
  backendVersion$: Observable<ServiceVersion>;
  version: string = '';
  user$ = this.store.select(selectUser);
  userProjectMember$ = this.store.select(selectUserProjectMember);

  constructor(
    @Inject(MSAL_GUARD_CONFIG) private msalGuardConfig: MsalGuardConfiguration,
    private authService: MsalService,
    private msalBroadcastService: MsalBroadcastService,
    private userAuth: UserAuthService,
    private userRole: UserPermissionService,
    private httpService: UtilsHttpService,
    private store: Store
  ) {
    this.backendVersion$ = this.httpService.getVersion();
    this.version = `fe V${environment.frontendVersion}`;
    this.backendVersion$.subscribe(value => {
      console.log('Backend-Version erhalten:', value.version);
      this.version = `be V${value.version} | fe V${environment.frontendVersion}`;
    });
  }

  async ngOnInit(): Promise<void> {
    this.authService.instance.enableAccountStorageEvents(); // Optional - This will enable ACCOUNT_ADDED and ACCOUNT_REMOVED events emitted when a user logs in or out of another tab or window

    this.msalBroadcastService.inProgress$
      .pipe(
        filter(
          (status: InteractionStatus) => status === InteractionStatus.None
        ),
        takeUntil(this._destroying$)
      )
      .subscribe(async () => {
        this.checkAndSetActiveAccount();
        const activeAccount = this.authService.instance.getActiveAccount();
        if (activeAccount != null) {
          const user: any = await firstValueFrom(this.userAuth.loginUser());
          console.log(
            'active user claims: ',
            activeAccount.idTokenClaims?.roles
          );
          this.store.dispatch(
            UserActions.setUser({
              email: activeAccount.username,
              name: activeAccount.name || '',
              roles: activeAccount.idTokenClaims?.roles || [],
              projectMemberId: user?.projectMemberId,
            })
          );
          this.user$ = this.store.select(selectUser);
          this.userProjectMember$ = this.store.select(selectUserProjectMember);
        }
      });
  }

  checkAndSetActiveAccount() {
    const activeAccount = this.authService.instance.getActiveAccount();
    if (!activeAccount) {
      const tenantAccount = this.authService.instance
        .getAllAccounts()
        .find(a => a.tenantId === environment.oauth.tenantId);

      if (tenantAccount) {
        this.authService.instance.setActiveAccount(tenantAccount);
      }
    }
  }
}
