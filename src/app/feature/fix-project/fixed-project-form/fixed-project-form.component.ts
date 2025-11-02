import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfirmDirective } from '../../../core/confirm.directive';
import {
  FixedProject,
  FixedProjectCreate,
} from '../../../core/models/fixed-project';
import { GenericContentFormComponent } from '../../../core/generic-content-form.component';
import { Utilities } from '../../../core/utilities';

@Component({
  selector: 'tec-fixed-project-form',
  standalone: true,
  imports: [CommonModule, ConfirmDirective, ReactiveFormsModule],
  templateUrl: './fixed-project-form.component.html',
  styleUrls: ['./fixed-project-form.component.scss'],
})
export class FixedProjectFormComponent
  extends GenericContentFormComponent<FixedProject, FixedProjectCreate>
  implements OnInit
{
  override form = this.fb.group({
    id: [''],
    name: ['', [Validators.required]],
    startDate: [Utilities.getCurrentDate(), [Validators.required]],
    budget: ['', [Validators.required]],
    projectId: [''],
  });

  ngOnInit() {
    this.form.controls.startDate.setValue(
      Utilities.instantToDate(this.form.controls.startDate.value)
    );
  }
}
