import { getSelectableThemes } from './getSelectableThemes';

describe('getSelectableThemes', () => {
  it('includes the 1980 extra theme in the user-facing picker', () => {
    const theme = getSelectableThemes().find((item) => item.id === '1980');

    expect(theme).toBeDefined();
    expect(theme?.name).toBe('1980');
    expect(theme?.isExtra).toBe(true);
  });
});
