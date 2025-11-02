import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { selectProjectMembersLoading } from '../../store/project-member-store/project-member.selectors';
import { selectCustomersLoading } from '../../store/customer-store/customer.selectors';
import { selectProjectsLoading } from '../../store/project-store/project.selectors';
import { selectSubProjectsLoading } from '../../store/sub-project-store/sub-project.selectors';
import { selectTimeExpensesLoading } from '../../store/time-expense-store/time-expense.selectors';

@Injectable({
  providedIn: 'root',
})
export class SpinnerService {
  private combinedLoading$: Observable<boolean>;

  constructor(private store: Store) {
    const customersLoading$ = this.store.select(selectCustomersLoading);
    const projectMembersLoading$ = this.store.select(
      selectProjectMembersLoading
    );
    const projectsLoading$ = this.store.select(selectProjectsLoading);
    const subProjectsLoading$ = this.store.select(selectSubProjectsLoading);
    const timeExpensesLoading$ = this.store.select(selectTimeExpensesLoading);

    this.combinedLoading$ = combineLatest([
      customersLoading$,
      projectMembersLoading$,
      projectsLoading$,
      subProjectsLoading$,
      timeExpensesLoading$,
    ]).pipe(map(loadingStates => loadingStates.some(loading => loading)));
  }

  getCombinedLoadingObservable(): Observable<boolean> {
    return this.combinedLoading$;
  }
}
