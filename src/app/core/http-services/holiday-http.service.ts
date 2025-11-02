import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHttpService } from './base-http.service';
import { Holiday, HolidayCreate, ProjectMemberWorkingDetails } from '../model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HolidayHttpService extends BaseHttpService<
  Holiday,
  HolidayCreate
> {
  override readonly baseUrl = environment.apiUrl + '/vacations';

  getHolidaysByProjectMemberId(projectMemberId: string): Observable<Holiday[]> {
    return this.http.get<Holiday[]>(
      `${this.baseUrl}/projectmember/${projectMemberId}`
    );
  }

  getAdminView(): Observable<ProjectMemberWorkingDetails[]> {
    return this.http.get<ProjectMemberWorkingDetails[]>(
      `${this.baseUrl}/admin/currentyear`
    );
  }

  getHolidaysByProjectMemberIdRange(
    projectMemberId: string,
    start_day: string,
    end_day: string
  ): Observable<Holiday[]> {
    return this.http.get<Holiday[]>(
      `${this.baseUrl}/projectmember/${projectMemberId}/${start_day}/${end_day}`
    );
  }
}
