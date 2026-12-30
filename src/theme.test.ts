import { Theme } from '@mui/material';
import { FormgenTheme, getFormgenTheme, theme } from './theme';

const darkFormgen: FormgenTheme = {
  ...theme,
  palette: {
    ...theme.palette,
    background: {
      ...theme.palette.background,
      head: 'rgba(255,255,255,0.2)',
    },
  },
};

describe('getFormgenTheme', () => {
  it('uses the light header color', () => {
    expect(theme.palette.background.head).toBe('#eaeff5');
  });

  it('uses the CSS variables theme when available', () => {
    const muiTheme = {
      formgen: theme,
      vars: { formgen: darkFormgen },
    } as unknown as Theme;

    expect(getFormgenTheme(muiTheme)).toBe(darkFormgen);
  });

  it('falls back to the static formgen theme', () => {
    expect(getFormgenTheme({ formgen: darkFormgen } as unknown as Theme)).toBe(darkFormgen);
  });

  it('falls back to the built-in theme', () => {
    expect(getFormgenTheme({} as unknown as Theme)).toBe(theme);
  });
});
