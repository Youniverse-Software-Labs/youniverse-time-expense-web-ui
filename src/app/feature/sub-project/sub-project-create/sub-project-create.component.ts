import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SubProjectCreateFacadeService } from './sub-project-create.service';
import { SubProjectCreate } from '../../../core/model';
import { SubProjectFormComponent } from '../sub-project-form/sub-project-form.component';

@Component({
  selector: 'tec-sub-project-create',
  templateUrl: './sub-project-create.component.html',
  styleUrls: ['./sub-project-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SubProjectCreateFacadeService],
  standalone: true,
  imports: [SubProjectFormComponent],
})
export class SubProjectCreateComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(SubProjectCreateFacadeService);

  projectId = '';

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.projectId = params['id'];
    });
  }
  create(item: SubProjectCreate) {
    item.projectId = this.projectId;
    this.service.create(item);
  }
}
