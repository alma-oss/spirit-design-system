import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import React from 'react';
import {
  ariaAttributesTest,
  classNamePrefixProviderTest,
  restPropsTest,
  stylePropsTest,
  validHtmlAttributesTest,
} from '@local/tests';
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
});
