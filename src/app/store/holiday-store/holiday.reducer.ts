import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createFeature, createReducer, on } from '@ngrx/store';
import { HolidayActions, HolidayServiceActions } from './holiday.actions';
import { Holiday } from '../../core/model';

export const holidayFeatureKey = 'holiday';

export interface State extends EntityState<Holiday> {
  loading: boolean;
  activeHolidayProjectMemberId: string | undefined;
}

export const holidayAdapter: EntityAdapter<Holiday> =
  createEntityAdapter<Holiday>();

export const initialState: State = holidayAdapter.getInitialState({
  activeHolidayProjectMemberId: undefined,
  loading: false,
});

export const reducer = createReducer(
  initialState,
  //LOADING ACTIONS
  on(HolidayActions.loadAllHolidays, (state): State => {
    return { ...state, loading: true };
  }),
  on(HolidayActions.loadHolidaysByEmployeeId, (state): State => {
    return { ...state, loading: true };
  }),
  on(HolidayActions.loadHolidaysSuccess, (state: State, action): State => {
    return holidayAdapter.setAll(action.holiday, {
      ...state,
      loading: false,
    });
  }),
  on(HolidayActions.loadHolidaysFailure, (state): State => {
    return {
      ...state,
      activeHolidayProjectMemberId: '',
      loading: false,
    };
  }),
  on(HolidayActions.createHolidaySuccess, (state: State, action): State => {
    return holidayAdapter.addOne(action.holiday, {
      ...state,
      loading: false,
    });
  }),
  on(HolidayActions.updateHolidaySuccess, (state: State, action): State => {
    return holidayAdapter.setOne(action.holiday, {
      ...state,
      loading: false,
    });
  }),
  on(HolidayActions.deleteHolidaySuccess, (state: State, action): State => {
    return holidayAdapter.removeOne(action.id, {
      ...state,
      loading: false,
    });
  }),
  on(HolidayActions.createHolidayFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(HolidayActions.updateHolidayFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(HolidayActions.deleteHolidayFailure, (state): State => {
    return { ...state, loading: false };
  }),
  on(HolidayServiceActions.triggerHolidayRemoval, (state): State => {
    return { ...state, loading: true };
  }),
  on(HolidayServiceActions.triggerHolidayCreate, (state): State => {
    return { ...state, loading: true };
  }),
  on(HolidayServiceActions.triggerHolidayUpdate, (state): State => {
    return { ...state, loading: true };
  })
);

export const holidayFeature = createFeature({
  name: holidayFeatureKey,
  reducer,
});
