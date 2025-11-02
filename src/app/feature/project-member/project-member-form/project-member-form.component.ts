import { ChangeDetectionStrategy, Component, OnChanges } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { CommonModule } from '@angular/common';
import { GenericContentFormComponent } from '../../../core/generic-content-form.component';
import { ProjectMember, ProjectMemberCreate } from '../../../core/model';
import { Utilities } from '../../../core/utilities';

@Component({
  selector: 'tec-project-member-form',
  templateUrl: './project-member-form.component.html',
  styleUrls: ['./project-member-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [ReactiveFormsModule, ConfirmDirective, CommonModule],
})
export class ProjectMemberFormComponent
  extends GenericContentFormComponent<ProjectMember, ProjectMemberCreate>
  implements OnChanges
{
  constructor() {
    super();
  }

  override form = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    position: ['', []],
    dailyMinutesToWork: ['0', []],
    dailyHoursToWork: ['00:00', []],
    startDate: [Utilities.getCurrentDate(), []],
  });
}
