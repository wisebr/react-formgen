import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FormgenContext from '../FormgenContext';
import Library from './Library';

jest.mock('react-dnd', () => ({ useDrag: jest.fn() }));

describe('Library', () => {
  it('shows the localized empty message when there are no options', () => {
    const html = renderToStaticMarkup(
      <FormgenContext.Provider
        value={{
          adapterLocale: {},
          locales: {},
          getLocale: (key) => (key === 'lib.empty' ? '暂无可选项' : key),
          iconMap: {},
          elementMap: {},
          settingMap: {},
        }}>
        <Library name="cliParamMetaSet" items={[]} dragType="cliParam" />
      </FormgenContext.Provider>,
    );

    expect(html).toContain('暂无可选项');
  });
});
