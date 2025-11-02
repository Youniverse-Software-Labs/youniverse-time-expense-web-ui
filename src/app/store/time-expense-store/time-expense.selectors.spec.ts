import * as fromTimeExpense from './time-expense.reducer';
import { selectTimeExpenseState } from './time-expense.selectors';

describe('TimeExpense Selectors', () => {
  it('should select the feature state', () => {
    const result = selectTimeExpenseState({
      [fromTimeExpense.timeExpenseFeatureKey]: {},
    });

    expect(result).toEqual({});
  });
});
