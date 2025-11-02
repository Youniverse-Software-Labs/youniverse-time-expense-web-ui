import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectMemberEditService } from './project-member-edit.service';
import { ProjectMember, ProjectMemberCreate } from '../../../core/model';
import { ProjectMemberFormComponent } from '../project-member-form/project-member-form.component';
import { PushPipe } from '@ngrx/component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tec-project-member-edit',
  templateUrl: './project-member-edit.component.html',
  styleUrls: ['./project-member-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectMemberEditService],
  standalone: true,
  imports: [ProjectMemberFormComponent, PushPipe, CommonModule],
})
export class ProjectMemberEditComponent implements OnInit {
  projectMember$ = this.service.activeProjectMember$;
  constructor(
    private readonly route: ActivatedRoute,
    private readonly service: ProjectMemberEditService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.service.setActiveId(params['id']);
    });
  }

  delete(projectMember: ProjectMember) {
    this.service.delete(projectMember.id);
  }
  create(item: ProjectMemberCreate) {
    this.service.create(item);
  }

  update(item: ProjectMemberCreate) {
    this.service.update(item);
  }
}
