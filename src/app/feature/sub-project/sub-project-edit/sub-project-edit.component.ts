import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubProjectEditService } from './sub-project-edit.service';
import { SubProject, SubProjectCreate } from '../../../core/model';
import { SubProjectFormComponent } from '../sub-project-form/sub-project-form.component';
import { PushPipe } from '@ngrx/component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tec-sub-project-edit',
  templateUrl: './sub-project-edit.component.html',
  styleUrls: ['./sub-project-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SubProjectEditService],
  imports: [CommonModule, SubProjectFormComponent, PushPipe],
  standalone: true,
})
export class SubProjectEditComponent implements OnInit {
  subProject$ = this.service.activeSubProject$;
  projectMembers$ = this.service.projectMembers$;
  constructor(
    private readonly route: ActivatedRoute,
    private readonly service: SubProjectEditService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.service.setActiveId(params['subProjectId']);
    });
  }

  delete(subProject: SubProject) {
    this.service.delete(subProject.id);
  }

  create(item: SubProjectCreate) {
    this.service.create(item);
  }

  update(item: any) {
    const convertedItem: SubProjectCreate = {
      name: item.name,
      projectId: item.projectId,
      startDate: item.startDate,
      blockOnOverBudget: item.blockOnOverBudget,
      plannedMinutes: item.plannedMinutes,
      rateType: item.rateType,
      rateAmount: item.rateAmount,
      projectMembers: item.workerRows.map((workerRate: any) => ({
        id: workerRate.projectMemberIdControl,
        hourlyRate: workerRate.rateControl,
      })),
    };
    this.service.update(convertedItem);
  }
}
