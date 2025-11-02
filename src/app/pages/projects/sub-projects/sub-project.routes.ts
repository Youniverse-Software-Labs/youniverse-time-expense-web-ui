import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { SubProjectCreateComponent } from '../../../feature/sub-project/sub-project-create/sub-project-create.component';
import { SubProjectEditComponent } from '../../../feature/sub-project/sub-project-edit/sub-project-edit.component';

export const SubProjectRoutes: Routes = [
  {
    path: 'create',
    component: SubProjectCreateComponent,
  },
  {
    path: ':subProjectId/edit',
    component: SubProjectEditComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(SubProjectRoutes)],
  exports: [RouterModule],
})
export class SubProjectRoutesModule {}
