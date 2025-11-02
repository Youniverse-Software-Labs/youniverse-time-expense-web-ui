import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FilterArchivedPipe,
  TableFilterPipe,
} from '../../../shared/pipes/table-filter.pipe';
import { SubProjectListTableRowComponent } from '../../sub-project/sub-project-list/sub-project-list-table/sub-project-list-table-row/sub-project-list-table-row.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FixedProjectListTableRowComponent } from './fixed-project-list-table-row/fixed-project-list-table-row.component';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';
import { FixedProject } from '../../../core/models/fixed-project';
import { SpinnerComponent } from '../../../view/spinner/spinner.component';

@Component({
  selector: 'tec-fixed-project-list',
  standalone: true,
  imports: [
    CommonModule,
    FilterArchivedPipe,
    SubProjectListTableRowComponent,
    TableFilterPipe,
    RouterLink,
    FixedProjectListTableRowComponent,
    SpinnerComponent,
  ],
  templateUrl: './fixed-project-list.component.html',
  styleUrls: ['./fixed-project-list.component.scss'],
})
export class FixedProjectListComponent implements OnInit {
  readonly #store = inject(FixedProjectStore);
  fixedProjects = this.#store.entities;
  isLoading = this.#store.loadingFixedProjects;

  constructor(private route: ActivatedRoute) {}

  onDuplicate(fixedProject: FixedProject) {
    const { id, ...fixedProjectClone } = fixedProject;
    this.#store.create(fixedProjectClone);
  }

  onDelete(fixedProject: FixedProject) {
    this.#store.delete(fixedProject.id);
  }

  ngOnInit(): void {
    this.#store.reset();
    this.route.params.subscribe(params => {
      const projectId = params['id'];
      if (projectId) {
        this.#store.loadAllByProjectId(projectId);
      }
    });
  }
}
