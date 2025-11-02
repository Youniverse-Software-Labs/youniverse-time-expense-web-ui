import { Component } from '@angular/core';
import { SubProjectListComponent } from '../../sub-project/sub-project-list/sub-project-list.component';

@Component({
  selector: 'tec-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.scss'],
  standalone: true,
  imports: [SubProjectListComponent],
})
export class ProjectDetailsComponent {}
