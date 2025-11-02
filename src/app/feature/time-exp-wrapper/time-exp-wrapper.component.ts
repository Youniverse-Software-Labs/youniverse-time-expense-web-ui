import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { ProjectMember } from '../../core/model';
import {
  selectActiveProjectMember,
  selectUserProjectMember,
} from '../../store/project-member-store/project-member.selectors';
import { ProjectMemberActions } from '../../store/project-member-store/project-member.actions';
import { selectUser } from '../../store/user-store/user.selectors';
import { TimeExpComponent } from '../time-exp/time-exp.component';

@Component({
  selector: 'tec-time-exp-wrapper',
  templateUrl: './time-exp-wrapper.component.html',
  styleUrls: ['./time-exp-wrapper.component.scss'],
  standalone: true,
  imports: [TimeExpComponent],
})

/*
 Wrapper component for admins to view time-expenses of employee defined by route id,
 */
export class TimeExpWrapperComponent {
  employee$: Observable<ProjectMember | undefined> = this.store.select(
    selectActiveProjectMember
  );

  constructor(private store: Store, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const setProjectMemberId = params['id'];
      if (setProjectMemberId) {
        //If params['id'] given by route, select this employee
        this.employee$ = this.store.select(selectActiveProjectMember);
        this.store.dispatch(
          ProjectMemberActions.loadProjectMemberById({
            id: setProjectMemberId,
          })
        );
      } else {
        //If no employeeId given by route, fetch from store user.projectMemberId
        this.store.select(selectUser).subscribe(user => {
          if (user && user.projectMemberId) {
            this.employee$ = this.store.select(selectUserProjectMember);
            this.store.dispatch(
              ProjectMemberActions.loadProjectMemberById({
                id: user.projectMemberId,
              })
            );
          }
        });
      }
    });
  }
}
