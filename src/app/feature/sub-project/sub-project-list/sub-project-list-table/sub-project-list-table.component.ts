import { Component, Input } from '@angular/core';
import {
  FilterArchivedPipe,
  TableFilterPipe,
} from '../../../../shared/pipes/table-filter.pipe';
import { NgForOf, NgIf } from '@angular/common';
import { Project } from '../../../../core/model';
import { SubProjectListTableRowComponent } from './sub-project-list-table-row/sub-project-list-table-row.component';
import { FixedProjectListComponent } from '../../../fix-project/fixed-project-list/fixed-project-list.component';

@Component({
  selector: 'tec-sub-project-list-table',
  templateUrl: './sub-project-list-table.component.html',
  styleUrls: ['./sub-project-list-table.component.scss'],
  standalone: true,
  imports: [
    FilterArchivedPipe,
    NgForOf,
    NgIf,
    TableFilterPipe,
    SubProjectListTableRowComponent,
    FixedProjectListComponent,
  ],
})
export class SubProjectListTableComponent {
  @Input() project!: Project;
  @Input() filterText!: string;
  @Input() includeArchived = false;
}
