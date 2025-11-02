import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromTimeExpense from './time-expense.reducer';
import { TimeExpense } from '../../core/model';

export const selectTimeExpenseState =
  createFeatureSelector<fromTimeExpense.State>(
    fromTimeExpense.timeExpenseFeatureKey
  );

const { selectAll, selectEntities } =
  fromTimeExpense.timeExpenseAdapter.getSelectors();
export const selectTimeExpensesLoading = createSelector(
  selectTimeExpenseState,
  state => state?.loading
);

export const selectTimeExpenseEntities = createSelector(
  selectTimeExpenseState,
  selectEntities
);

export const selectAllTimeExpenses = createSelector(
  selectTimeExpenseState,
  selectAll
);

export const selectActiveTimeExpenseId = createSelector(
  selectTimeExpenseState,
  (state: fromTimeExpense.State): string | undefined => {
    return state.activeTimeExpenseProjectMemberId;
  }
);

export const selectActiveTimeExpense = createSelector(
  selectTimeExpenseEntities,
  selectActiveTimeExpenseId,
  (entities, entityId): TimeExpense | undefined => {
    if (!entityId) {
      return undefined;
    }
    return entities[entityId];
  }
);
