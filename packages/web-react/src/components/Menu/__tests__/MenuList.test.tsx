import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { type ComponentProps, type ForwardedRef, createRef, forwardRef } from 'react';
import { restPropsTest, stylePropsTest } from '@local/tests';
import { Icon } from '../../Icon';
import { Item } from '../../Item';
import Menu from '../Menu';
import BaseMenuList from '../MenuList';

jest.mock('../../../hooks/useIcon');

// A `MenuList` always lives in a `Menu`; the menu stays closed here so the tests control the focus.
const MenuList = forwardRef<HTMLDivElement, ComponentProps<typeof BaseMenuList>>(
  (props, ref: ForwardedRef<HTMLDivElement>) => (
    <Menu id="menu" isOpen={false} onToggle={() => {}}>
      <BaseMenuList data-testid="menu-list" {...props} ref={ref} />
    </Menu>
  ),
);

const renderMenu = () =>
  render(
    <>
      <button type="button">Before</button>
      <MenuList aria-label="Options">
        <Item startSlot={<Icon name="edit" />}>Edit</Item>
        <Item>Duplicate</Item>
        <Item isDisabled>Archive</Item>
        <Item>Delete</Item>
      </MenuList>
      <button type="button">After</button>
    </>,
  );

describe('MenuList', () => {
  stylePropsTest((props) => <MenuList {...props} aria-label="Options" />, 'menu-list');

  restPropsTest((props) => <MenuList {...props} aria-label="Options" />, '[role="menu"]');

  it('should render a vertical menu of menu item buttons', () => {
    renderMenu();

    expect(screen.getByRole('menu', { name: 'Options' })).toHaveAttribute('aria-orientation', 'vertical');
    expect(screen.getAllByRole('menuitem')).toHaveLength(4);
    expect(screen.getByRole('menuitem', { name: 'Edit' }).tagName).toBe('BUTTON');
  });

  it('should name a menu item by its text only', () => {
    renderMenu();

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toBeInTheDocument();
  });

  it('should let an item override the element type', () => {
    render(
      <MenuList aria-label="Options">
        <Item elementType="a" href="#">
          Preview
        </Item>
      </MenuList>,
    );

    expect(screen.getByRole('menuitem', { name: 'Preview' }).tagName).toBe('A');
  });

  it('should be a single tab stop', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('button', { name: 'Before' }));
    await user.tab();

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveAttribute('tabindex', '-1');

    await user.tab();

    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('should move focus with up and down arrows, skip disabled items and wrap', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('menuitem', { name: 'Duplicate' }));
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();

    await user.keyboard('{ArrowUp}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('should leave left and right arrows alone', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('should move focus to the first and last item with Home and End', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('menuitem', { name: 'Duplicate' }));
    await user.keyboard('{End}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();

    await user.keyboard('{Home}');

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('should move focus to the next item starting with the typed character', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    await user.keyboard('d');

    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: 'Duplicate' })).toHaveAttribute('tabindex', '0');

    await user.keyboard('d');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('should not move focus to a disabled item by typing', async () => {
    const user = userEvent.setup();
    renderMenu();

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    await user.keyboard('a');

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('should skip a disabled link item', async () => {
    const user = userEvent.setup();
    render(
      <MenuList aria-label="Options">
        <Item>Edit</Item>
        <Item elementType="a" href="#" isDisabled aria-disabled>
          Preview
        </Item>
        <Item>Delete</Item>
      </MenuList>,
    );

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it('should keep an item in the menu when its element type changes', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <MenuList aria-label="Options">
        <Item>Edit</Item>
        <Item>Preview</Item>
      </MenuList>,
    );

    rerender(
      <MenuList aria-label="Options">
        <Item>Edit</Item>
        <Item elementType="a" href="#">
          Preview
        </Item>
      </MenuList>,
    );
    await user.click(screen.getByRole('menuitem', { name: 'Edit' }));
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Preview' })).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: 'Preview' })).toHaveAttribute('tabindex', '0');
  });

  it('should not let a menu item button submit a form', () => {
    render(
      <MenuList aria-label="Options">
        <Item>Edit</Item>
        <Item elementType="a" href="#">
          Preview
        </Item>
      </MenuList>,
    );

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('menuitem', { name: 'Preview' })).not.toHaveAttribute('type');
  });

  it('should forward the ref of an item and keep it in the menu', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <MenuList aria-label="Options">
        <Item<'button'> ref={ref}>Edit</Item>
      </MenuList>,
    );

    expect(ref.current).toBe(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(ref.current).toHaveAttribute('tabindex', '0');
  });

  it('should forward the ref of the menu', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MenuList aria-label="Options" ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('menu'));
  });
});
