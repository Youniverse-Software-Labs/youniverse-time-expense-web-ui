import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FixedProject } from '../../../../core/models/fixed-project';
import { ConfirmDirective } from '../../../../core/confirm.directive';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'tec-fixed-project-list-table-row',
  standalone: true,
  imports: [CommonModule, ConfirmDirective, RouterLink],
  templateUrl: './fixed-project-list-table-row.component.html',
  styleUrls: ['./fixed-project-list-table-row.component.scss'],
})
export class FixedProjectListTableRowComponent {
  @Input() fixedProject!: FixedProject;
  @Output() clickedDuplicate = new EventEmitter<FixedProject>();
  @Output() clickedDelete = new EventEmitter<FixedProject>();
}
