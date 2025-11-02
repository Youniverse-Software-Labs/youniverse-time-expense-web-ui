import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { TimeExpenseActions } from './time-expense.actions';
import { TimeExpense } from '../../core/model';

export const timeExpenseFeatureKey = 'timeExpense';

export interface State extends EntityState<TimeExpense> {
  loading: boolean;
  activeTimeExpenseProjectMemberId: string | undefined;
}

export const timeExpenseAdapter: EntityAdapter<TimeExpense> =
  createEntityAdapter<TimeExpense>();

export const initialState: State = timeExpenseAdapter.getInitialState({
  activeTimeExpenseProjectMemberId: undefined,
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(TimeExpenseActions.loadTimeExpenseById, (state): State => {
    return { ...state, loading: true };
  }),
  on(
    TimeExpenseActions.loadTimeExpenseByIdSuccess,
    (state: State, action): State => {
      return timeExpenseAdapter.setOne(action.timeExpense, {
        ...state,
        activeTimeExpenseProjectMemberId: action.timeExpense?.id,
        //TODO: check for null / undefined / empty
        loading: false,
      });
    }
  ),
  on(TimeExpenseActions.loadTimeExpenseByIdFailure, (state): State => {
    return {
      ...state,
      activeTimeExpenseProjectMemberId: '',
      loading: false,
    };
  })
);

export const timeExpenseFeature = createFeature({
  name: timeExpenseFeatureKey,
  reducer,
});
