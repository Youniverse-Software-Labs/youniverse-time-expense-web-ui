import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectFormComponent } from '../project-form/project-form.component';
import { PushPipe } from '@ngrx/component';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../project.service';
import { Project, ProjectCreate } from '../../../core/model';

@Component({
  selector: 'tec-project-edit',
  templateUrl: './project-edit.component.html',
  styleUrls: ['./project-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectService],
  standalone: true,
  imports: [CommonModule, ProjectFormComponent, PushPipe],
})
export class ProjectEditComponent implements OnInit {
  project$ = this.service.activeProject$;
  projectMembers$ = this.service.projectMembers$;
  customers$ = this.service.customers$;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly service: ProjectService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.service.setActiveId(params['id']);
    });
  }

  delete(project: Project) {
    this.service.delete(project.id);
  }
  create(item: ProjectCreate) {
    this.service.create(item);
  }

  update(item: any) {
    const convertedItem: ProjectCreate = {
      name: item.name,
      customerId: item.customerId.toString(),
      projectLeads: item.projectLeaderIds.map((leader: any) => ({
        projectMemberId: leader.projectMemberIdControl,
      })),
      subProjects: [],
    };
    this.service.update(convertedItem);
  }
}
