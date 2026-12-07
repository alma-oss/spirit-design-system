import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { useState } from 'react';
import { Button } from '../../Button';
import { Icon } from '../../Icon';
import { Item } from '../../Item';
import Menu from '../Menu';
import MenuList from '../MenuList';
import MenuPopover from '../MenuPopover';
import MenuTrigger from '../MenuTrigger';
import UncontrolledMenu from '../UncontrolledMenu';

jest.mock('../../../hooks/useIcon');

type User = ReturnType<typeof userEvent.setup>;

const ControlledMenu = ({ onEdit, isInitiallyOpen = false }: { onEdit?: () => void; isInitiallyOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);

  return (
    <>
      <Menu id="actions" isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)}>
        <MenuTrigger elementType={Button}>Actions</MenuTrigger>
        <MenuPopover>
          <MenuList aria-label="Options">
            <Item startSlot={<Icon name="edit" />} onClick={onEdit}>
              Edit
            </Item>
            <Item>Duplicate</Item>
            <Item>Delete</Item>
          </MenuList>
        </MenuPopover>
      </Menu>
      <button type="button">After</button>
    </>
  );
};

describe('Menu', () => {
  it('should make the trigger control the menu list', () => {
    render(<ControlledMenu />);

    const trigger = screen.getByRole('button', { name: 'Actions' });

    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-controls', screen.getByRole('menu', { hidden: true }).id);
  });

  it('should make the popover presentational', () => {
    render(<ControlledMenu />);

    expect(screen.queryByRole('dialog', { hidden: true })).not.toBeInTheDocument();
    expect(screen.getByRole('menu', { hidden: true }).parentElement).toHaveAttribute('role', 'presentation');
  });

  it('should generate the list id from the menu id', () => {
    render(<ControlledMenu />);

    expect(screen.getByRole('menu', { hidden: true })).toHaveAttribute('id', 'actions-list');
  });

  it('should focus the first item when opened with a click or ArrowDown', async () => {
    const user = userEvent.setup();
    render(<ControlledMenu />);

    await user.click(screen.getByRole('button', { name: 'Actions' }));

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();

    await user.keyboard('{Escape}');
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('should focus the last item when opened with ArrowUp', async () => {
    const user = userEvent.setup();
    render(<ControlledMenu />);

    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard('{ArrowUp}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
  });

  it.each([
    ['ArrowDown', 'Edit'],
    ['ArrowUp', 'Delete'],
  ])('should move focus into an open menu with %s on the trigger', async (key, itemName) => {
    const user = userEvent.setup();
    render(<ControlledMenu isInitiallyOpen />);

    screen.getByRole('button', { name: 'Actions' }).focus();
    await user.keyboard(`{${key}}`);

    expect(screen.getByRole('menuitem', { name: itemName })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('should focus the first item when reopened after ArrowUp on the trigger of an open menu', async () => {
    const user = userEvent.setup();
    render(<ControlledMenu isInitiallyOpen />);

    const trigger = screen.getByRole('button', { name: 'Actions' });
    trigger.focus();
    await user.keyboard('{ArrowUp}');

    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await user.click(trigger);

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  });

  it('should not submit a surrounding form with the default trigger', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <UncontrolledMenu>
          <MenuTrigger>Actions</MenuTrigger>
          <MenuPopover>
            <MenuList aria-label="Options">
              <Item>Edit</Item>
            </MenuList>
          </MenuPopover>
        </UncontrolledMenu>
      </form>,
    );

    const trigger = screen.getByRole('button', { name: 'Actions' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    trigger.focus();
    await user.keyboard('{Enter}');

    expect(trigger).toHaveAttribute('type', 'button');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should let an explicit type of the trigger win', () => {
    render(
      <UncontrolledMenu>
        <MenuTrigger type="submit">Actions</MenuTrigger>
        <MenuPopover>
          <MenuList aria-label="Options">
            <Item>Edit</Item>
          </MenuList>
        </MenuPopover>
      </UncontrolledMenu>,
    );

    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute('type', 'submit');
  });

  it('should close with Escape and return focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<ControlledMenu />);

    const trigger = screen.getByRole('button', { name: 'Actions' });
    await user.click(trigger);
    await user.keyboard('{Escape}');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it.each([
    ['a click', async (user: User) => user.click(screen.getByText('Edit'))],
    ['Enter', async (user: User) => user.keyboard('{Enter}')],
    ['Space', async (user: User) => user.keyboard(' ')],
  ])('should activate an item with %s, close and return focus to the trigger', async (_, activate) => {
    const user = userEvent.setup();
    const onEdit = jest.fn();
    render(<ControlledMenu onEdit={onEdit} />);

    const trigger = screen.getByRole('button', { name: 'Actions' });
    await user.click(trigger);
    await activate(user);

    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('should close on Tab and let focus move on', async () => {
    const user = userEvent.setup();
    render(<ControlledMenu />);

    const trigger = screen.getByRole('button', { name: 'Actions' });
    await user.click(trigger);
    await user.tab();

    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();

    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));

    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('should not close when a disabled link item is clicked', async () => {
    const user = userEvent.setup();
    const DisabledLinkMenu = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <Menu id="links" isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)}>
          <MenuTrigger elementType={Button}>Links</MenuTrigger>
          <MenuPopover>
            <MenuList aria-label="Links">
              <Item elementType="a" href="#" isDisabled aria-disabled onClick={(event) => event.preventDefault()}>
                Preview
              </Item>
            </MenuList>
          </MenuPopover>
        </Menu>
      );
    };
    render(<DisabledLinkMenu />);

    await user.click(screen.getByRole('menuitem', { name: 'Preview' }));

    expect(screen.getByRole('button', { name: 'Links' })).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('UncontrolledMenu', () => {
  it('should open and close by itself', async () => {
    const user = userEvent.setup();
    render(
      <UncontrolledMenu id="uncontrolled">
        <MenuTrigger elementType={Button}>Actions</MenuTrigger>
        <MenuPopover>
          <MenuList aria-label="Options">
            <Item>Edit</Item>
          </MenuList>
        </MenuPopover>
      </UncontrolledMenu>,
    );

    const trigger = screen.getByRole('button', { name: 'Actions' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();

    await user.keyboard('{Escape}');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
