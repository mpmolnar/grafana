import { getBuiltInThemes, getThemeById } from './registry';

describe('theme registry', () => {
  it('registers the 1980 extra theme', () => {
    const theme = getBuiltInThemes(['1980']).find((item) => item.id === '1980');

    expect(theme).toBeDefined();
    expect(theme?.name).toBe('1980');
    expect(theme?.isExtra).toBe(true);
  });

  it('builds the 1980 theme with dark mode and neon accents', () => {
    const theme = getThemeById('1980');

    expect(theme.name).toBe('1980');
    expect(theme.colors.mode).toBe('dark');
    expect(theme.colors.primary.main).toBe('#00FFFF');
    expect(theme.colors.accent.main).toBe('#FF00FF');
  });

  it('excludes 1980 when not in allowed extras', () => {
    const theme = getBuiltInThemes([]).find((item) => item.id === '1980');

    expect(theme).toBeUndefined();
  });
});
