import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FixedProject,
  FixedProjectCreate,
} from 'src/app/core/models/fixed-project';
import { FixedProjectStore } from '../../../store/fixed-project-store/fixed-project.store';
import { FixedProjectFormComponent } from '../fixed-project-form/fixed-project-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tec-fixed-project-edit',
  standalone: true,
  imports: [CommonModule, FixedProjectFormComponent],
  templateUrl: './fixed-project-edit.component.html',
  styleUrls: ['./fixed-project-edit.component.scss'],
})
export class FixedProjectEditComponent implements OnInit {
  readonly #route = inject(ActivatedRoute);
  readonly #router = inject(Router);
  readonly #store = inject(FixedProjectStore);
  fixedProject = this.#store.active;

  ngOnInit(): void {
    this.#route.params.subscribe(params => {
      this.#store.setActiveId(params['fixedProjectId']);
    });
  }

  onDelete(project: FixedProject) {
    this.#store.delete(project.id);
    this.#redirectToProjectOverview();
  }

  onCreate(item: FixedProjectCreate) {
    this.#store.create(item);
    this.#redirectToProjectOverview();
  }

  onUpdate(item: FixedProject) {
    this.#store.update(item);
    this.#redirectToProjectOverview();
  }

  #redirectToProjectOverview() {
    this.#router.navigate(['../../../'], { relativeTo: this.#route });
  }
}
