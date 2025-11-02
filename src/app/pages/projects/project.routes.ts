import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { ProjectDetailsComponent } from '../../feature/project/project-details/project-details.component';
import { ProjectListComponent } from '../../feature/project/project-list/project-list.component';
import { ProjectCreateComponent } from '../../feature/project/project-create/project-create.component';
import { ProjectEditComponent } from '../../feature/project/project-edit/project-edit.component';

export const ProjectRoutes: Routes = [
  { path: '', component: ProjectListComponent },
  { path: 'create', component: ProjectCreateComponent },
  { path: ':id/edit', component: ProjectEditComponent },
  {
    path: ':id',
    component: ProjectDetailsComponent,
  },
  {
    path: ':id/sub-projects',
    loadChildren: () =>
      import('./sub-projects/sub-project.module').then(m => m.SubProjectModule),
  },
  {
    path: ':id/fixed-projects',
    loadChildren: () =>
      import('./fixed-projects/fixed-project.module').then(
        m => m.FixedProjectModule
      ),
  },
];
@NgModule({
  imports: [RouterModule.forChild(ProjectRoutes)],
  exports: [RouterModule],
})
export class ProjectRoutesModule {}
