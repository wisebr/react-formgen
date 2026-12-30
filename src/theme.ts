import { Theme } from '@mui/material';
import { blue, green, lightBlue } from '@mui/material/colors';
import { CSSProperties } from 'react';
import { DeepPartial } from './types';

type Color = CSSProperties['color'];

export interface FormgenTheme {
  palette: {
    background: {
      active: Color;
      dragover: Color;
      selected: Color;
      head: Color;
    };
    border: {
      hover: Color;
      selected: Color;
    };
    text: {
      clickable: Color;
    };
  };
}

export interface InjectFormgenTheme extends Theme {
  formgen: FormgenTheme;
}

export interface InjectFormgenCssVarsTheme {
  vars: {
    formgen: FormgenTheme;
  };
}

export type InjectFormgenThemeOptions = DeepPartial<InjectFormgenTheme>;

export const theme: FormgenTheme = {
  palette: {
    background: {
      active: blue[100],
      dragover: green[100],
      selected: lightBlue[100],
      head: '#eaeff5',
    },
    border: {
      hover: lightBlue[100],
      selected: lightBlue[200],
    },
    text: {
      clickable: lightBlue[600],
    },
  },
};

export const getFormgenTheme = (muiTheme: Theme): FormgenTheme => {
  const injectedTheme = muiTheme as Partial<InjectFormgenTheme & InjectFormgenCssVarsTheme>;
  // MUI 的 CSS 变量主题会随 color scheme 切换，优先于静态 formgen 配置。
  return injectedTheme.vars?.formgen ?? injectedTheme.formgen ?? theme;
};
