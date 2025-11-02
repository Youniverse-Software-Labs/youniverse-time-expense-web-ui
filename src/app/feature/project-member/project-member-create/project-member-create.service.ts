import { Injectable } from '@angular/core';
import { ProjectMemberStoreService } from '../../../store/project-member-store/project-member-store.service';
import { ProjectMemberCreate } from '../../../core/model';

@Injectable()
export class ProjectMemberCreateFacadeService {
  constructor(private readonly common: ProjectMemberStoreService) {}

  create(projectMember: ProjectMemberCreate): void {
    this.common.create(projectMember);
  }
}
