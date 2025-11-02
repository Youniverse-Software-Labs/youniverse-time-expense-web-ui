import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FixedProjectCreate } from '../../../core/models/fixed-project';
import { SubProjectFormComponent } from '../../sub-project/sub-project-form/sub-project-form.component';
import { FixedProjectFormComponent } from '../fixed-project-form/fixed-project-form.component';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';

@Component({
  selector: 'tec-fixed-project-create',
  standalone: true,
  imports: [CommonModule, SubProjectFormComponent, FixedProjectFormComponent],
  templateUrl: './fixed-project-create.component.html',
  styleUrls: ['./fixed-project-create.component.scss'],
})
export class FixedProjectCreateComponent implements OnInit {
  readonly #route = inject(ActivatedRoute);
  readonly #router = inject(Router);
  readonly #store = inject(FixedProjectStore);

  projectId = '';

  ngOnInit(): void {
    this.#route.params.subscribe(params => {
      this.projectId = params['id'];
    });
  }
  create(item: FixedProjectCreate) {
    const result = {
      ...item,
      id: undefined,
      projectId: parseInt(this.projectId, 10),
      startDate: new Date(item.startDate).toISOString(),
    };
    this.#store.create(result);
    this.#router.navigate(['../../'], { relativeTo: this.#route });
  }
}
