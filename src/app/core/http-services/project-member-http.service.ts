import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHttpService } from './base-http.service';
import {
  ProjectMember,
  ProjectMemberCreate,
  ProjectMemberWorkingDetails,
} from '../model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectMemberHttpService extends BaseHttpService<
  ProjectMember,
  ProjectMemberCreate
> {
  override readonly baseUrl = environment.apiUrl + '/projectmembers';

  getProjectMemberWorkingDetailsYear(
    year: string,
    id: string
  ): Observable<ProjectMemberWorkingDetails> {
    return this.http.get<ProjectMemberWorkingDetails>(
      `${environment.apiUrl}/vacations/projectmember/details/${year}/${id}`
    );
  }
}
