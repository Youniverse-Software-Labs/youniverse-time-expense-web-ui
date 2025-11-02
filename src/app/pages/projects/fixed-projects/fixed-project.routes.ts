import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { FixedProjectCreateComponent } from '../../../feature/fix-project/fixed-project-create/fixed-project-create.component';
import { FixedProjectEditComponent } from '../../../feature/fix-project/fixed-project-edit/fixed-project-edit.component';

export const FixedProjectRoutes: Routes = [
  {
    path: 'create',
    component: FixedProjectCreateComponent,
  },
  {
    path: ':fixedProjectId/edit',
    component: FixedProjectEditComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(FixedProjectRoutes)],
  exports: [RouterModule],
})
export class FixedProjectRoutesModule {}
