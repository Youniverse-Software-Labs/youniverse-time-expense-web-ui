import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProjectFormComponent } from '../project-form/project-form.component';
import { PushPipe } from '@ngrx/component';
import { ProjectService } from '../project.service';
import { CustomerActions } from '../../../store/customer-store/customer.actions';
import { ProjectCreate } from '../../../core/model';

@Component({
  selector: 'tec-project-create',
  templateUrl: './project-create.component.html',
  styleUrls: ['./project-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectService],
  standalone: true,
  imports: [ProjectFormComponent, PushPipe],
})
export class ProjectCreateComponent {
  projectMembers$ = this.service.projectMembers$;
  customers$ = this.service.customers$;
  constructor(private readonly service: ProjectService, private store: Store) {
    this.store.dispatch(CustomerActions.loadCustomers());
  }

  create(project: ProjectCreate) {
    this.service.create(project);
  }
}
