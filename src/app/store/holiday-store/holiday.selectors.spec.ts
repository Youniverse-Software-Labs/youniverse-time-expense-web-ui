import { selectHolidayState } from './holiday.selectors';
import * as fromHoliday from './holiday.reducer';

describe('Holiday Selectors', () => {
  it('should select the feature state', () => {
    const result = selectHolidayState({
      [fromHoliday.holidayFeatureKey]: {},
    });

    expect(result).toEqual({});
  });
});
