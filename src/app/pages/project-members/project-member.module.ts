import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PushPipe } from '@ngrx/component';
import { ProjectMemberEditComponent } from '../../feature/project-member/project-member-edit/project-member-edit.component';
import { ProjectMemberCreateComponent } from '../../feature/project-member/project-member-create/project-member-create.component';
import { ProjectMemberListComponent } from '../../feature/project-member/project-member-list/project-member-list.component';
import { ProjectMemberFormComponent } from '../../feature/project-member/project-member-form/project-member-form.component';
import { ShortDateDirective } from '../../core/short-date.directive';
import { ConfirmDirective } from '../../core/confirm.directive';
import { ProjectMemberStoreModule } from '../../store/project-member-store/project-member-store.module';
import { ProjectMemberRoutesModule } from './project-member.routes';

@NgModule({
  imports: [
    ProjectMemberCreateComponent,
    ProjectMemberEditComponent,
    ProjectMemberListComponent,
    ProjectMemberFormComponent,
    ShortDateDirective,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PushPipe,
    ConfirmDirective,
    ProjectMemberStoreModule,
    ProjectMemberRoutesModule,
  ],
})
export class ProjectMemberModule {}
