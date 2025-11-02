import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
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
  ProjectMember,
  RateType,
  SubProject,
  SubProjectCreate,
} from '../../../core/model';
import { Utilities } from '../../../core/utilities';

@Component({
  selector: 'tec-sub-project-form',
  templateUrl: './sub-project-form.component.html',
  styleUrls: ['./sub-project-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ConfirmDirective],
})
export class SubProjectFormComponent
  extends GenericContentFormComponent<SubProject, SubProjectCreate>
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
  @Input() editProjectMembers: boolean;

  _projectMembers: ProjectMember[] = [];
  superProjectId: string | null;
  subProjectId: string | null;

  durationInput: string = '';

  constructor() {
    super();
    this.superProjectId = '';
    this.subProjectId = '';
    this.editProjectMembers = false;
  }

  /*WORKER ROWS*/
  get workerRows() {
    return this.form.controls.workerRows;
  }
  addWorkerRowControl() {
    this.workerRows.push(this.createNewWorkerRow());
  }

  removeWorkerRowControl(i: number) {
    this.workerRows.removeAt(i);
  }

  createNewWorkerRow() {
    return new FormGroup({
      projectMemberIdControl: new FormControl('', {
        validators: [],
      }),
      rateControl: new FormControl('', {
        validators: [],
      }),
    });
  }

  override ngOnChanges(): void {
    super.ngOnChanges();
    if (this.form && this.inputValue?.id) {
      console.log('input', this.inputValue);
      this.setFormValues(this.inputValue);

      this.durationInput = Utilities.formatDuration(
        this.form.controls.plannedMinutes.getRawValue()
      );
      this.editMode = true;
      const rateData = this.inputValue.projectMembers || [];
      const numExistingRows = this.workerRows ? this.workerRows.length : 1;
      const numNewRows = rateData.length - numExistingRows;
      for (let i = 0; i < numNewRows; i++) {
        this.addWorkerRowControl();
      }
      rateData.forEach((rate, index) => {
        const workerRow = this.workerRows.at(index);
        if (workerRow) {
          const projectMemberIdControl = workerRow.get(
            'projectMemberIdControl'
          );
          const rateControl = workerRow.get('rateControl');
          if (projectMemberIdControl && rateControl) {
            projectMemberIdControl.setValue(rate.id);
            rateControl.setValue(rate.hourlyRate.toString());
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
    blockOnOverBudget: [false],
    plannedMinutes: [0],
    trackedMinutesTotal: [0],
    rateType: [RateType.NONE],
    rateAmount: [0],
    startDate: [Utilities.getCurrentDate(), []],
    workerRows: new FormArray([this.createNewWorkerRow()]),
  });

  containsID(projectMemberIdControl: FormControl<string | null>): boolean {
    const found = this._projectMembers.find(
      p => p.id === projectMemberIdControl.getRawValue()
    );
    return found != null;
  }

  protected readonly Utilities = Utilities;

  getOpenBudget() {
    return (
      this.form.controls.plannedMinutes.getRawValue() -
      this.form.controls.trackedMinutesTotal.getRawValue()
    );
  }

  protected readonly RateType = RateType;
}
