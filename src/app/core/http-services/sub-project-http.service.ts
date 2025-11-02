import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHttpService } from './base-http.service';
import { Rate, SubProject, SubProjectCreate } from '../model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class SubProjectHttpService extends BaseHttpService<
  SubProject,
  SubProjectCreate
> {
  override readonly baseUrl = environment.apiUrl + '/subprojects';

  getSubProjectsByProjectId(projectId: string): Observable<SubProject[]> {
    //May be optimized by requesting only subprojects with projectid from endpoint
    //filter result array and return only SubProject with matching projectId
    return this.http
      .get<SubProject[]>(this.baseUrl)
      .pipe(
        map((subProjects: SubProject[]) =>
          subProjects.filter(
            (subProject: SubProject) => subProject.projectId === projectId
          )
        )
      );
  }

  updateSubProjectMembers(
    projectId: string,
    projectMembers: Rate[]
  ): Observable<string[]> {
    return this.http.post<string[]>(
      `${this.baseUrl}/${projectId}/projectMembers`,
      { projectMembers: projectMembers }
    );
  }
}
