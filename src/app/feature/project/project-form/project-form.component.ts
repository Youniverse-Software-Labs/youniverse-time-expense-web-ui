import {
  ChangeDetectionStrategy,
  Component,
  OnChanges,
  Input,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericContentFormComponent } from '../../../core/generic-content-form.component';
import { ConfirmDirective } from '../../../core/confirm.directive';
import {
  Customer,
  Project,
  ProjectCreate,
  ProjectMember,
} from '../../../core/model';

@Component({
  selector: 'tec-project-form',
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmDirective],
})
export class ProjectFormComponent
  extends GenericContentFormComponent<Project, ProjectCreate>
  implements OnChanges
{
  @Input()
  set projectMembers(value: ProjectMember[] | undefined) {
    if (value) {
      this._projectMembers = value;
    }
  }

  get projectMembers(): ProjectMember[] {
    return this._projectMembers;
  }

  @Input()
  set customers(value: Customer[] | undefined) {
    if (value) {
      this._customers = value;
    }
  }

  get customers(): Customer[] {
    return this._customers;
  }

  @Input() editLeaders: boolean;
  projectId: string | null;
  _projectMembers: ProjectMember[] = [];
  _customers: Customer[] = [];

  constructor() {
    super();
    this.projectId = '';
    this.editLeaders = false;
  }

  /*PROJECTLEADER ROWS*/

  get projectLeaderIds() {
    return this.form.controls.projectLeaderIds;
  }

  addLeaderRowControl() {
    this.projectLeaderIds.push(this.createNewLeaderRow());
  }

  removeLeaderRowControl(i: number) {
    this.projectLeaderIds.removeAt(i);
  }

  createNewLeaderRow() {
    return new FormGroup({
      projectMemberIdControl: new FormControl('', {
        validators: [],
      }),
    });
  }

  override ngOnChanges(): void {
    super.ngOnChanges();
    if (this.form && this.inputValue?.id) {
      console.log(
        'project-form.setFormvalues, count(projectMembers)=' +
          this._projectMembers.length
      );
      this.setFormValues(this.inputValue);
      this.editMode = true;
      // At least 1 project-leader row
      const projectLeaders = this.inputValue.projectLeads;
      const numExistingRows = this.projectLeaderIds?.length;
      const numNewRows = projectLeaders.length - numExistingRows;
      if (numNewRows < 0) {
        for (let i = 0; i < -numNewRows; i++) {
          this.removeLeaderRowControl(numExistingRows - i);
        }
      } else {
        for (let i = 0; i < numNewRows; i++) {
          this.addLeaderRowControl();
        }
      }
      projectLeaders.forEach((lead, index) => {
        const leaderRow = this.projectLeaderIds.at(index);
        if (leaderRow) {
          const projectMemberIdControl = leaderRow.get(
            'projectMemberIdControl'
          );
          if (projectMemberIdControl) {
            projectMemberIdControl.setValue(lead.projectMemberId);
          }
        }
      });
    }
  }

  trackByFn(index: number, item: any) {
    return item.id;
  }

  override form = this.fb.group({
    name: ['', [Validators.required]],
    customerId: ['', [Validators.required]],
    projectLeaderIds: new FormArray([this.createNewLeaderRow()]),
    subProjectNames: this.fb.array([]),
  });
}
