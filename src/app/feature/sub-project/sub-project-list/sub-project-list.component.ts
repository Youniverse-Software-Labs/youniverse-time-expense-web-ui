import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { Project, SubProject } from '../../../core/model';
import { selectActiveProject } from '../../../store/project-store/project.selectors';
import { ProjectActions } from '../../../store/project-store/project.actions';
import { AsyncPipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SubProjectListTableComponent } from './sub-project-list-table/sub-project-list-table.component';

@Component({
  selector: 'tec-sub-project-list',
  templateUrl: './sub-project-list.component.html',
  styleUrls: ['./sub-project-list.component.scss'],
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    AsyncPipe,
    SubProjectListTableComponent,
    NgIf,
  ],
})
export class SubProjectListComponent implements OnInit {
  filterText = '';
  superProjectId = '';
  private store = inject(Store);
  private route = inject(ActivatedRoute);

  project$: Observable<Project | undefined> =
    this.store.select(selectActiveProject);
  includeArchived = false;

  @Output() selectSubProject = new EventEmitter<SubProject>();

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const projectId = params.get('id');
      this.setSuperProjectId(projectId);
      if (projectId) {
        this.store.dispatch(ProjectActions.loadProjectById({ id: projectId }));
      }
    });
    this.superProjectId = '';
  }

  setSuperProjectId(id: string | null): void {
    this.superProjectId = id === null ? '' : id;
  }
}
