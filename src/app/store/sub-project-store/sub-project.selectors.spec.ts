import * as fromSubProject from './sub-project.reducer';
import { selectSubProjectState } from './sub-project.selectors';

describe('Subproject Selectors', () => {
  it('should select the feature state', () => {
    const result = selectSubProjectState({
      [fromSubProject.subProjectFeatureKey]: {},
    });

    expect(result).toEqual({});
  });
});
