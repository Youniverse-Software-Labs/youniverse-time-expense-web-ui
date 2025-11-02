import { Component, inject, Input } from '@angular/core';
import { SubProject } from '../../../../../core/model';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SubProjectServiceActions } from '../../../../../store/sub-project-store/sub-project.actions';
import { Store } from '@ngrx/store';
import { ConfirmDirective } from '../../../../../core/confirm.directive';
import { Utilities } from '../../../../../core/utilities';

@Component({
  selector: 'tec-sub-project-list-table-row',
  templateUrl: './sub-project-list-table-row.component.html',
  styleUrls: ['./sub-project-list-table-row.component.scss'],
  standalone: true,
  imports: [DatePipe, RouterLink, ConfirmDirective, NgClass],
})
export class SubProjectListTableRowComponent {
  readonly store = inject(Store);

  @Input() subProject!: SubProject;
  @Input() archived = false;

  doDuplicate(subProject: SubProject) {
    //Remove id from subProject
    const { id, ...subProjectClone } = subProject;
    this.store.dispatch(
      SubProjectServiceActions.triggerSubProjectCreate({
        subProject: subProjectClone,
      })
    );
  }

  doDelete(subProject: SubProject) {
    this.store.dispatch(
      SubProjectServiceActions.triggerSubProjectRemoval({ id: subProject.id })
    );
  }

  protected readonly Utilities = Utilities;
}
