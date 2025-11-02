import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PushPipe } from '@ngrx/component';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { CustomerStoreModule } from '../../../store/customer-store/customer-store.module';
import { SubProjectRoutesModule } from './sub-project.routes';
import { SubProjectFormComponent } from '../../../feature/sub-project/sub-project-form/sub-project-form.component';
import { SubProjectCreateComponent } from '../../../feature/sub-project/sub-project-create/sub-project-create.component';
import { SubProjectEditComponent } from '../../../feature/sub-project/sub-project-edit/sub-project-edit.component';
import { SubProjectListComponent } from '../../../feature/sub-project/sub-project-list/sub-project-list.component';
@NgModule({
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    ConfirmDirective,
    CustomerStoreModule,
    RouterModule,
    SubProjectRoutesModule,
    SubProjectFormComponent,
    PushPipe,
    SubProjectCreateComponent,
    SubProjectEditComponent,
    SubProjectListComponent,
  ],
})
export class SubProjectModule {}
