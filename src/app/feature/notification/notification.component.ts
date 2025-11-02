import { Component, Input } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Store } from '@ngrx/store';
import { getEmptyUser } from '../../core/mock';
import { NotificationMessage, User } from '../../core/model';
import { selectAllNotifications } from '../../store/notification-store/notification.selectors';
import { NotificationActions } from '../../store/notification-store/notification.actions';
import { AsyncPipe, CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  selector: 'tec-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss'],
  standalone: true,
  imports: [AsyncPipe, CommonModule],
})
export class NotificationComponent {
  @Input() user$: Observable<User> = of(getEmptyUser());
  filterText: string;
  notifications$: Observable<NotificationMessage[]> = this.store.select(
    selectAllNotifications
  );

  deleteNotification(id: string) {
    // TODO: when backend supports notification states or deletion
    // this.store.dispatch(NotificationActions.deleteNotification({ id }));
  }
  constructor(private store: Store) {
    this.filterText = '';
    //fetch users notifications
    this.store.dispatch(NotificationActions.loadNotificationsByEmployeeId());
  }
}
