import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { NotificationMessage, ServiceVersion } from './model';
import {
  getEmptyNotificationMessage,
  getTestNotificationMessage,
} from './mock';

@Injectable({
  providedIn: 'root',
})
export class UtilsHttpService {
  private notificationsURL = environment.apiUrl + '/notifications';
  private versionURL = environment.apiUrl + '/version';

  constructor(private http: HttpClient) {}

  //Needs to be converted from hh:mm to minutes
  convertDurationToMinutes(duration: string): number {
    const [hours, minutes] = duration.split(':');
    return parseInt(hours, 10) * 60 + parseInt(minutes, 10);
  }

  getVersion(): Observable<ServiceVersion> {
    return this.http.get<ServiceVersion>(`${this.versionURL}`);
  }

  getNotificationsByProjectMemberId(): Observable<NotificationMessage[]> {
    return this.http.get<NotificationMessage[]>(`${this.notificationsURL}`);
  }

  getAllNotifications(): Observable<NotificationMessage[]> {
    //return this.http.get<NotificationMessage[]>(this.notificationsURL);
    return of([getTestNotificationMessage(), getEmptyNotificationMessage()]);
  }
}
