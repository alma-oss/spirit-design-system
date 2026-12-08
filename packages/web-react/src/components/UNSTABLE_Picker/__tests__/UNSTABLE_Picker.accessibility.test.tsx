import '@testing-library/jest-dom';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import React, { type ComponentProps, useState } from 'react';
import {
  accessibilityAriaDescribedByTest,
  accessibilityDisabledTest,
  accessibilityTest,
  accessibilityValidationStateTest,
} from '@local/tests';
import { useToggle } from '../../../hooks';
import { UNSTABLE_Picker, UNSTABLE_PickerGroup, UNSTABLE_PickerItem } from '..';

jest.mock('../../../hooks/useIcon');

const pickerFieldId = 'picker-accessibility';
const pickerShellId = `picker-${pickerFieldId}`;
const popoverDomId = `${pickerShellId}-popover`;
const selectionDomId = `${pickerShellId}-selection`;
const tagDescriptionDomId = `${pickerShellId}-tag-description`;

describe('UNSTABLE_Picker accessibility', () => {
  const PickerTest = (props: Partial<ComponentProps<typeof UNSTABLE_Picker>>) => {
    const [isOpen, onToggle] = useToggle(false);

    return (
      <UNSTABLE_Picker
        data-testid="picker-test"
        id={pickerFieldId}
        label="Languages"
        selectedKeys={[]}
        onSelectionChange={() => {}}
        validationText="Validation text"
        {...props}
        isOpen={isOpen}
        onToggle={onToggle}
      >
        <UNSTABLE_PickerGroup label="Language">
          <UNSTABLE_PickerItem value="cs">Czech</UNSTABLE_PickerItem>
          <UNSTABLE_PickerItem value="dk">Danish</UNSTABLE_PickerItem>
        </UNSTABLE_PickerGroup>
      </UNSTABLE_Picker>
    );
  };

  accessibilityTest(PickerTest, '[data-testid="picker-test"]');

  accessibilityDisabledTest(PickerTest, '[data-testid="picker-test"]');

  accessibilityValidationStateTest(PickerTest, '[data-testid="picker-test"]');

  accessibilityAriaDescribedByTest(PickerTest, `#${selectionDomId}`);

  describe('ARIA attributes', () => {
    it('sets outer input container group label to field label', () => {
      render(<PickerTest />);

      expect(screen.getByRole('group', { name: 'Languages' })).toBeInTheDocument();
    });

    it('uses role group and default selection aria-label when nothing is selected', () => {
      render(<PickerTest />);
      const selection = document.getElementById(selectionDomId);

      expect(selection).toHaveAttribute('role', 'group');
      expect(selection).toHaveAttribute('aria-label', 'Selected Languages');
      expect(selection).toHaveAttribute('aria-live', 'off');
      expect(selection).toHaveAttribute('aria-atomic', 'false');
      expect(selection).toHaveAttribute('aria-relevant', 'additions');
    });

    it('should arm the selection live region only while focus is inside the tag area', () => {
      render(
        <>
          <PickerTest selectedKeys={['cs']} />
          <button type="button">Outside</button>
        </>,
      );
      const selection = document.getElementById(selectionDomId);
      const row = within(selection as HTMLElement).getAllByRole('row')[0]!;

      expect(selection).toHaveAttribute('aria-live', 'off');

      act(() => row.focus());

      expect(selection).toHaveAttribute('aria-live', 'polite');

      act(() => screen.getByRole('button', { name: 'Outside' }).focus());

      expect(selection).toHaveAttribute('aria-live', 'off');
    });

    it('should keep the selection live region off while the popover owns focus', () => {
      render(<PickerTest selectedKeys={['cs']} />);

      fireEvent.click(screen.getByRole('button', { name: 'Add' }));

      expect(document.getElementById(selectionDomId)).toHaveAttribute('aria-live', 'off');
    });

    it('should move focus to the selection element when the last tag is removed', () => {
      const StatefulPicker = () => {
        const [selectedKeys, setSelectedKeys] = useState(['cs']);

        return <PickerTest selectedKeys={selectedKeys} onSelectionChange={setSelectedKeys} />;
      };

      render(<StatefulPicker />);
      const selection = document.getElementById(selectionDomId);

      act(() =>
        within(selection as HTMLElement)
          .getAllByRole('row')[0]!
          .focus(),
      );
      fireEvent.keyDown(document.activeElement as HTMLElement, { key: 'Delete' });

      expect(selection).toHaveAttribute('role', 'group');
      expect(selection).toHaveAttribute('tabindex', '-1');
      expect(selection).toHaveFocus();
      expect(selection).toHaveAttribute('aria-live', 'off');
    });

    it('uses role grid when selection has tags', () => {
      render(<PickerTest selectedKeys={['cs']} />);
      const selection = document.getElementById(selectionDomId);

      expect(selection).toHaveAttribute('role', 'grid');
      expect(selection).toHaveAttribute('aria-label', 'Selected Languages');
    });

    it('applies custom selectionAriaLabel with label substitution', () => {
      render(
        <PickerTest
          strings={{
            selection: {
              labelAria: 'Picked: {label}',
            },
          }}
        />,
      );

      expect(document.getElementById(selectionDomId)).toHaveAttribute('aria-label', 'Picked: Languages');
    });

    it('marks empty selection placeholder as aria-hidden', () => {
      render(<PickerTest />);
      const selection = screen.getByRole('group', { name: 'Selected Languages' });
      const placeholder = within(selection).getByText('Languages');

      expect(placeholder).toHaveAttribute('aria-hidden', 'true');
    });

    it('links trigger to popover with haspopup, expanded, and controls', () => {
      render(<PickerTest />);
      const trigger = screen.getByRole('button', { name: 'Add' });

      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveAttribute('aria-controls', popoverDomId);

      fireEvent.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(document.getElementById(popoverDomId)).toBeInTheDocument();
    });

    it('exposes tag instruction text in a hidden element', () => {
      render(
        <PickerTest
          strings={{
            tag: {
              descriptionAria: 'Custom remove hint',
            },
          }}
        />,
      );
      const el = document.getElementById(tagDescriptionDomId);

      expect(el).toBeInTheDocument();
      expect(el).toHaveAttribute('hidden');
      expect(el).toHaveTextContent('Custom remove hint');
    });

    it('links tag instruction text to each focusable tag row via aria-describedby', () => {
      render(<PickerTest selectedKeys={['cs']} />);
      const row = screen.getByRole('row', { name: 'Czech' });

      expect(row).toHaveAttribute('aria-describedby', tagDescriptionDomId);
    });

    it('exposes UNSTABLE_PickerGroup label on the nested fieldset in the popover', () => {
      render(<PickerTest />);
      fireEvent.click(screen.getByRole('button', { name: 'Add' }));

      expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument();
    });
  });
});
