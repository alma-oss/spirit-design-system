import '@testing-library/jest-dom';
import { act, render, screen, within } from '@testing-library/react';
import React from 'react';
import { accessibilityAriaDescribedByTest } from '@local/tests';
import { Label } from '../..';
import { UNSTABLE_Combobox, UNSTABLE_ComboboxOption } from '..';

jest.mock('../../../hooks/useIcon');

describe('UNSTABLE_Combobox accessibility', () => {
  accessibilityAriaDescribedByTest(
    (props) => (
      <UNSTABLE_Combobox
        {...props}
        id="combobox-aria-describedby"
        label="Languages"
        isOpen={false}
        onToggle={jest.fn()}
        selectedKeys={[]}
        onSelectionChange={jest.fn()}
        inputValue=""
        onInputChange={jest.fn()}
        optionKeys={['cs']}
      >
        <UNSTABLE_ComboboxOption value="cs">
          <Label>Czech</Label>
        </UNSTABLE_ComboboxOption>
      </UNSTABLE_Combobox>
    ),
    'input[role="combobox"]',
  );

  it('should have accessible name and closed combobox pattern attributes by default', () => {
    render(
      <UNSTABLE_Combobox
        id="a11y"
        label="Languages"
        isOpen={false}
        onToggle={jest.fn()}
        selectedKeys={[]}
        onSelectionChange={jest.fn()}
        inputValue=""
        onInputChange={jest.fn()}
        optionKeys={['cs']}
      >
        <UNSTABLE_ComboboxOption value="cs">
          <Label>Czech</Label>
        </UNSTABLE_ComboboxOption>
      </UNSTABLE_Combobox>,
    );

    const input = screen.getByRole('combobox', { name: 'Languages' });

    expect(input).toHaveAttribute('aria-haspopup', 'listbox');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('should set multiselectable attribute on open listbox', () => {
    render(
      <UNSTABLE_Combobox
        id="a11y-open"
        label="Languages"
        isOpen
        onToggle={jest.fn()}
        selectedKeys={[]}
        onSelectionChange={jest.fn()}
        inputValue=""
        onInputChange={jest.fn()}
        optionKeys={['cs']}
      >
        <UNSTABLE_ComboboxOption value="cs">
          <Label>Czech</Label>
        </UNSTABLE_ComboboxOption>
      </UNSTABLE_Combobox>,
    );

    expect(screen.getByRole('listbox', { name: 'Languages' })).toHaveAttribute('aria-multiselectable', 'true');
  });

  describe('selection live region', () => {
    const renderCombobox = () =>
      render(
        <>
          <UNSTABLE_Combobox
            id="a11y-live"
            label="Languages"
            isOpen={false}
            onToggle={jest.fn()}
            selectedKeys={['cs']}
            onSelectionChange={jest.fn()}
            inputValue=""
            onInputChange={jest.fn()}
            optionKeys={['cs']}
          >
            <UNSTABLE_ComboboxOption value="cs">
              <Label>Czech</Label>
            </UNSTABLE_ComboboxOption>
          </UNSTABLE_Combobox>
          <button type="button">Outside</button>
        </>,
      );

    it('should arm the selection live region only while focus is inside the tag area', () => {
      renderCombobox();
      const selection = screen.getByRole('grid');
      const row = within(selection).getAllByRole('row')[0]!;

      expect(selection).toHaveAttribute('aria-live', 'off');

      act(() => row.focus());

      expect(selection).toHaveAttribute('aria-live', 'polite');

      act(() => screen.getByRole('button', { name: 'Outside' }).focus());

      expect(selection).toHaveAttribute('aria-live', 'off');
    });

    it('should keep the selection live region off while the input has focus', () => {
      renderCombobox();

      act(() => screen.getByRole('combobox').focus());

      expect(screen.getByRole('grid')).toHaveAttribute('aria-live', 'off');
    });
  });
});
