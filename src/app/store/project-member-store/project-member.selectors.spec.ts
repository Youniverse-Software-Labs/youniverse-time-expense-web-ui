import * as fromProjectMember from './project-member.reducer';
import { selectProjectMemberState } from './project-member.selectors';

describe('ProjectMember Selectors', () => {
  it('should select the feature state', () => {
    const result = selectProjectMemberState({
      [fromProjectMember.projectMemberFeatureKey]: null,
    });

    expect(result).toBeNull();
  });
});
