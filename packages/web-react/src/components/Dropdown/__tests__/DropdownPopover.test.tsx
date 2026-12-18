import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import {
  ariaAttributesTest,
  classNamePrefixProviderTest,
  restPropsTest,
  stylePropsTest,
  validHtmlAttributesTest,
} from '@local/tests';
import { ContextPropsProvider } from '../../../context';
import Dropdown from '../Dropdown';
import DropdownPopover from '../DropdownPopover';

describe('DropdownPopover', () => {
  classNamePrefixProviderTest(DropdownPopover, 'DropdownPopover');

  stylePropsTest(DropdownPopover);

  restPropsTest(DropdownPopover, '.DropdownPopover');

  validHtmlAttributesTest(DropdownPopover);

  ariaAttributesTest(DropdownPopover);

  it('should have children', () => {
    const dom = render(<DropdownPopover aria-label="Options">Popover</DropdownPopover>);
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveTextContent('Popover');
  });

  it('should have compact modifier class when isCompact is set', () => {
    const dom = render(
      <DropdownPopover aria-label="Options" isCompact>
        Popover
      </DropdownPopover>,
    );
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveClass('DropdownPopover--compact');
  });

  it('should not have compact modifier class by default', () => {
    const dom = render(<DropdownPopover aria-label="Options">Popover</DropdownPopover>);
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).not.toHaveClass('DropdownPopover--compact');
  });

  it('should have role="dialog" by default', () => {
    const dom = render(<DropdownPopover aria-label="Options">Popover</DropdownPopover>);
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveAttribute('role', 'dialog');
  });

  it('should not have aria-modal by default', () => {
    const dom = render(<DropdownPopover aria-label="Options">Popover</DropdownPopover>);
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).not.toHaveAttribute('aria-modal');
  });

  it('should allow overriding role via prop and must not have aria-modal', () => {
    const dom = render(
      <DropdownPopover role="listbox" aria-label="Options list">
        Popover
      </DropdownPopover>,
    );
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveAttribute('role', 'listbox');
    expect(popover).not.toHaveAttribute('aria-modal');
  });

  it.each([
    ['dialog', 1],
    ['presentation', 0],
  ])('should close on Tab from the last element of a popover with role="%s" %d times', async (role, calls) => {
    const user = userEvent.setup();
    const onToggle = jest.fn();
    render(
      <Dropdown id="dropdown" isOpen onToggle={onToggle}>
        <DropdownPopover role={role} enableAutoFocus={false}>
          <button type="button">Only</button>
        </DropdownPopover>
      </Dropdown>,
    );

    screen.getByRole('button', { name: 'Only' }).focus();
    await user.tab();

    expect(onToggle).toHaveBeenCalledTimes(calls);
  });

  it('should inherit props from dropdownPopover ContextProps', () => {
    const dom = render(
      <ContextPropsProvider value={{ dropdownPopover: { theme: 'theme-light-on-brand' } }}>
        <DropdownPopover aria-label="Options">Popover</DropdownPopover>
      </ContextPropsProvider>,
    );
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveClass('theme-light-on-brand');
  });

  it('should prefer direct props over dropdownPopover ContextProps', () => {
    const dom = render(
      <ContextPropsProvider value={{ dropdownPopover: { theme: 'theme-light-on-brand' } }}>
        <DropdownPopover aria-label="Options" theme="theme-light-default">
          Popover
        </DropdownPopover>
      </ContextPropsProvider>,
    );
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).toHaveClass('theme-light-default');
    expect(popover).not.toHaveClass('theme-light-on-brand');
  });

  it('should not forward global context props to the DOM element', () => {
    const dom = render(
      <ContextPropsProvider value={{ isDisabled: true, isRequired: true, validationState: 'danger' }}>
        <DropdownPopover aria-label="Options">Popover</DropdownPopover>
      </ContextPropsProvider>,
    );
    const popover = dom.container.querySelector('.DropdownPopover') as HTMLElement;

    expect(popover).not.toHaveAttribute('isDisabled');
    expect(popover).not.toHaveAttribute('isRequired');
    expect(popover).not.toHaveAttribute('validationState');
  });
});
