import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ProjectMemberCreateComponent } from '../../feature/project-member/project-member-create/project-member-create.component';
import { ProjectMemberEditComponent } from '../../feature/project-member/project-member-edit/project-member-edit.component';
import { ProjectMemberListComponent } from '../../feature/project-member/project-member-list/project-member-list.component';

export const ProjectMemberRoutes: Routes = [
  { path: 'create', component: ProjectMemberCreateComponent },
  { path: ':id', component: ProjectMemberEditComponent },
  { path: '', component: ProjectMemberListComponent },
];
@NgModule({
  imports: [RouterModule.forChild(ProjectMemberRoutes)],
  exports: [RouterModule],
})
export class ProjectMemberRoutesModule {}
