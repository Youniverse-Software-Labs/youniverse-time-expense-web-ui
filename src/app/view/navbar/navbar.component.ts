import { Component, Input, HostListener, ElementRef } from '@angular/core';
import { Store } from '@ngrx/store';
import { User } from '../../core/model';
import { interval, Observable, of, Subscription } from 'rxjs';
import { getEmptyUser } from '../../core/mock';
import { MsalService } from '@azure/msal-angular';
import { environment } from '../../../environments/environment';
import { UserPermissionService } from '../../core/services/user-permission.service';
import { selectNotificationsTotal } from '../../store/notification-store/notification.selectors';
import { NotificationActions } from '../../store/notification-store/notification.actions';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NotificationComponent } from '../../feature/notification/notification.component';

@Component({
  selector: 'tec-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, NotificationComponent],
})
export class NavbarComponent {
  @Input() version = '';
  @Input() user$: Observable<User> = of(getEmptyUser());
  navbarState: 'expanded' | 'collapsed' = 'collapsed';
  protected readonly infoUrl = environment.internalPoliciesUrl;
  name = '';
  navbarExpanded = false;
  notificationPopupExpanded = false;
  newMessagesCount$ = this.store.select(selectNotificationsTotal);
  private notificationRefreshInterval: Subscription;

  toggleNotificationPopup() {
    this.notificationPopupExpanded = !this.notificationPopupExpanded;
  }

  constructor(
    private authService: MsalService,
    protected permissionService: UserPermissionService,
    private readonly store: Store,
    private el: ElementRef
  ) {
    this.refreshNotifications();
    this.notificationRefreshInterval = interval(60000).subscribe(() => {
      this.refreshNotifications();
    });
  }

  refreshNotifications() {
    this.store.dispatch(NotificationActions.loadNotificationsByEmployeeId());
  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    //Hides left navbar when click on navbar except toggle-navbar-button
    const navbar = this.el.nativeElement.querySelector('.tec-navbar');
    const iconButton = this.el.nativeElement.querySelector(
      '.tec-navbar-toggle-button'
    );
    if (
      navbar &&
      !navbar.contains(event.target) &&
      (!iconButton || !iconButton.contains(event.target))
    ) {
      this.hideNavbar();
    }
    //Hides notification popup when click on navbar except show-notification-popup-button
    const notificationButton = this.el.nativeElement.querySelector(
      '.tec-notification-toggle-button'
    );
    if (
      navbar &&
      !navbar.contains(event.target) &&
      (!notificationButton || !notificationButton.contains(event.target))
    ) {
      this.hideNotificationPopup();
    }
  }

  @HostListener('window:scroll', ['$event'])
  onScroll() {
    this.hideNavbar();
    this.hideNotificationPopup();
  }

  toggleNavbar = () => {
    this.navbarExpanded = !this.navbarExpanded;
    this.navbarState = this.navbarExpanded ? 'expanded' : 'collapsed';
  };

  hideNavbar() {
    this.navbarExpanded = false;
    this.navbarState = 'collapsed';
  }

  hideNotificationPopup() {
    this.notificationPopupExpanded = false;
  }

  logout(popup?: boolean) {
    if (popup) {
      this.authService.logoutPopup({ mainWindowRedirectUri: '/' });
    } else {
      this.authService.logoutRedirect();
    }
  }

  ngOnDestroy() {
    // Beim Verlassen der Komponente das Intervall beenden, um Speicherleck zu vermeiden
    if (this.notificationRefreshInterval) {
      this.notificationRefreshInterval.unsubscribe();
    }
  }
}
