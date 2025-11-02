import { Injectable } from '@angular/core';
import { BaseHttpService } from './base-http.service';
import { Project, ProjectCreate, ProjectLead } from '../model';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectHttpService extends BaseHttpService<
  Project,
  ProjectCreate
> {
  override baseUrl = environment.apiUrl + '/projects';

  updateProjectLeads(
    projectId: string,
    projectLeads: ProjectLead[]
  ): Observable<string[]> {
    const requestBody = {
      projectLeads: projectLeads.map((lead: ProjectLead) => ({
        projectMemberId: Number(lead.projectMemberId),
      })),
    };
    return this.http.post<string[]>(
      `${this.baseUrl}/${projectId}/projectleads`,
      requestBody
    );
  }
}
