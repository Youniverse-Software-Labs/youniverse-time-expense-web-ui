import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProjectMemberCreateFacadeService } from './project-member-create.service';
import { ProjectMemberCreate } from '../../../core/model';
import { ProjectMemberFormComponent } from '../project-member-form/project-member-form.component';

@Component({
  selector: 'tec-project-member-create',
  templateUrl: './project-member-create.component.html',
  styleUrls: ['./project-member-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectMemberCreateFacadeService],
  standalone: true,
  imports: [ProjectMemberFormComponent],
})
export class ProjectMemberCreateComponent {
  constructor(private readonly service: ProjectMemberCreateFacadeService) {}
  create(projectMember: ProjectMemberCreate) {
    this.service.create(projectMember);
  }
}
