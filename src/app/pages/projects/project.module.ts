import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PushPipe } from '@ngrx/component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProjectDetailsComponent } from '../../feature/project/project-details/project-details.component';
import { ProjectCreateComponent } from '../../feature/project/project-create/project-create.component';
import { ProjectListComponent } from '../../feature/project/project-list/project-list.component';
import { ProjectEditComponent } from '../../feature/project/project-edit/project-edit.component';
import { ConfirmDirective } from '../../core/confirm.directive';
import { ProjectStoreModule } from '../../store/project-store/project-store.module';
import { ProjectMemberStoreModule } from '../../store/project-member-store/project-member-store.module';
import { CustomerStoreModule } from '../../store/customer-store/customer-store.module';
import { ProjectRoutesModule } from './project.routes';
import { SubProjectModule } from './sub-projects/sub-project.module';
import { ProjectFormComponent } from '../../feature/project/project-form/project-form.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PushPipe,
    ProjectCreateComponent,
    ProjectListComponent,
    ProjectEditComponent,
    ProjectDetailsComponent,
    ConfirmDirective,
    ProjectStoreModule,
    ProjectMemberStoreModule,
    CustomerStoreModule,
    RouterModule,
    ProjectRoutesModule,
    SubProjectModule,
    ProjectFormComponent,
  ],
})
export class ProjectModule {}
