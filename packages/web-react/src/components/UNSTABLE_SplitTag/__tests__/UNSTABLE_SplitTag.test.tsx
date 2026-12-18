import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import {
  ariaAttributesTest,
  classNamePrefixProviderTest,
  restPropsTest,
  stylePropsTest,
  validHtmlAttributesTest,
} from '@local/tests';
import { TextHyphens, TextWordBreaks } from '../../../constants';
import { ContextPropsProvider } from '../../../context';
import { ControlButton } from '../../ControlButton';
import { Dropdown, DropdownPopover, DropdownTrigger } from '../../Dropdown';
import { Item } from '../../Item';
import { Label } from '../../Label';
import { Tag } from '../../Tag';
import UNSTABLE_SplitTag from '../UNSTABLE_SplitTag';

describe('UNSTABLE_SplitTag', () => {
  classNamePrefixProviderTest(UNSTABLE_SplitTag, 'UNSTABLE_SplitTag');

  stylePropsTest(UNSTABLE_SplitTag);

  restPropsTest(UNSTABLE_SplitTag, 'div');

  validHtmlAttributesTest(UNSTABLE_SplitTag);

  ariaAttributesTest(UNSTABLE_SplitTag);

  it('should have default classname', () => {
    render(<UNSTABLE_SplitTag data-testid="test" />);

    expect(screen.getByTestId('test')).toHaveClass('UNSTABLE_SplitTag');
  });

  it('should render text children', () => {
    render(<UNSTABLE_SplitTag>Content</UNSTABLE_SplitTag>);

    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('should inherit color and size from splitTag ContextProps', () => {
    render(
      <ContextPropsProvider value={{ splitTag: { color: 'selected', size: 'small' } }}>
        <UNSTABLE_SplitTag>
          <Tag>Prague</Tag>
        </UNSTABLE_SplitTag>
      </ContextPropsProvider>,
    );

    expect(screen.getByText('Prague')).toHaveClass('Tag--selected', 'Tag--small');
  });

  it('should pass textHyphens and textWordBreak to nested Tags as defaults', () => {
    render(
      <UNSTABLE_SplitTag textHyphens={TextHyphens.AUTO} textWordBreak={TextWordBreaks.LONG_WORDS}>
        <Tag>Prague</Tag>
        <Tag textHyphens={TextHyphens.MANUAL} textWordBreak={TextWordBreaks.ANYWHERE}>
          Brno
        </Tag>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByText('Prague')).toHaveClass('text-hyphens-auto', 'text-word-break-long-words');
    expect(screen.getByText('Brno')).toHaveClass('text-hyphens-manual', 'text-word-break-anywhere');
  });

  it('should pass tag props to nested Tags and ControlButtons as defaults', () => {
    render(
      <UNSTABLE_SplitTag color="selected" isDisabled isSubtle size="large">
        <Tag>Prague</Tag>
        <Tag elementType="button">+5 km</Tag>
        <Tag elementType="button" aria-label="Remove Prague">
          <ControlButton elementType="span" aria-hidden="true" isSymmetrical />
        </Tag>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByText('Prague')).toHaveClass('Tag--selected', 'Tag--large', 'Tag--subtle', 'disabled');
    expect(screen.getByRole('button', { name: '+5 km' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove Prague' })).toHaveClass(
      'Tag--selected',
      'Tag--large',
      'disabled',
    );
    expect(screen.getByRole('button', { name: 'Remove Prague' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('.ControlButton')).toHaveClass(
      'ControlButton--small',
      'disabled',
    );
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('.ControlButton')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('should pass size to nested Items and their Labels', () => {
    render(
      <UNSTABLE_SplitTag size="xlarge">
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover>
            <Item>
              <Label>Item</Label>
            </Item>
          </DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByText('Item').closest('.Item')).toHaveClass('Item--xlarge');
    expect(screen.getByText('Item')).toHaveClass('Label--xlarge');
  });

  it("should prefer the Item's own size over the SplitTag context", () => {
    render(
      <UNSTABLE_SplitTag size="xlarge">
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover>
            <Item size="small">
              <Label>Item</Label>
            </Item>
          </DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByText('Item').closest('.Item')).toHaveClass('Item--small');
    expect(screen.getByText('Item').closest('.Item')).not.toHaveClass('Item--xlarge');
    expect(screen.getByText('Item')).toHaveClass('Label--small');
  });

  it('should allow nested Tags and ControlButtons to override non-size split tag defaults', () => {
    render(
      <UNSTABLE_SplitTag color="selected" isDisabled isSubtle size="large">
        <Tag color="neutral" isDisabled={false} isSubtle={false}>
          Prague
        </Tag>
        <Tag elementType="button" aria-label="Remove Prague" isDisabled={false}>
          <ControlButton elementType="span" aria-hidden="true" isDisabled={false} isSymmetrical />
        </Tag>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByText('Prague')).toHaveClass('Tag--neutral', 'Tag--large');
    expect(screen.getByText('Prague')).not.toHaveClass('Tag--selected', 'Tag--subtle', 'disabled');
    expect(screen.getByRole('button', { name: 'Remove Prague' })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('.ControlButton')).toHaveClass(
      'ControlButton--small',
    );
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('.ControlButton')).not.toHaveClass(
      'disabled',
    );
  });

  it('should keep remove action on the Tag segment', () => {
    const handleRemove = jest.fn();

    render(
      <UNSTABLE_SplitTag>
        <Tag elementType="button" aria-label="Remove Prague" onClick={handleRemove}>
          <ControlButton elementType="span" aria-hidden="true" isSymmetrical />
        </Tag>
      </UNSTABLE_SplitTag>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove Prague' }));

    expect(handleRemove).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('.ControlButton')?.tagName).toBe('SPAN');
    expect(screen.getByRole('button', { name: 'Remove Prague' }).querySelector('button')).not.toBeInTheDocument();
  });

  it('should render a DropdownTrigger with Tag as a button segment', () => {
    render(
      <UNSTABLE_SplitTag>
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen={false} onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover>Radius options</DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    expect(screen.getByRole('button', { name: '+5 km' })).toHaveClass('Tag');
  });

  it('should apply default theme-light-default to nested DropdownPopover when popoverProps is not provided', () => {
    const { container } = render(
      <UNSTABLE_SplitTag>
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover>Radius options</DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    expect(container.querySelector('.DropdownPopover')).toHaveClass('theme-light-default');
  });

  it('should forward popoverProps theme to nested DropdownPopover', () => {
    const { container } = render(
      <UNSTABLE_SplitTag popoverProps={{ theme: 'theme-light-on-brand' }}>
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover>Radius options</DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    const popover = container.querySelector('.DropdownPopover');

    expect(popover).toHaveClass('theme-light-on-brand');
    expect(popover).not.toHaveClass('theme-light-default');
  });

  it('should allow direct props on nested DropdownPopover to override popoverProps', () => {
    const { container } = render(
      <UNSTABLE_SplitTag popoverProps={{ theme: 'theme-light-on-brand' }}>
        <Tag>Prague</Tag>
        <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
          <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
          <DropdownPopover theme="theme-light-default">Radius options</DropdownPopover>
        </Dropdown>
      </UNSTABLE_SplitTag>,
    );

    const popover = container.querySelector('.DropdownPopover');

    expect(popover).toHaveClass('theme-light-default');
    expect(popover).not.toHaveClass('theme-light-on-brand');
  });

  it('should inherit popoverProps from splitTag ContextProps', () => {
    const { container } = render(
      <ContextPropsProvider value={{ splitTag: { popoverProps: { theme: 'theme-light-on-brand' } } }}>
        <UNSTABLE_SplitTag>
          <Tag>Prague</Tag>
          <Dropdown id="radius-dropdown" isOpen onToggle={jest.fn()}>
            <DropdownTrigger elementType={Tag}>+5 km</DropdownTrigger>
            <DropdownPopover>Radius options</DropdownPopover>
          </Dropdown>
        </UNSTABLE_SplitTag>
      </ContextPropsProvider>,
    );

    expect(container.querySelector('.DropdownPopover')).toHaveClass('theme-light-on-brand');
  });
});
