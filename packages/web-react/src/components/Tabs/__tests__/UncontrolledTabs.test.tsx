import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import user from '@testing-library/user-event';
import React from 'react';
import TabContent from '../TabContent';
import TabItem from '../TabItem';
import TabList from '../TabList';
import TabPane from '../TabPane';
import UncontrolledTabs from '../UncontrolledTabs';

describe('UncontrolledTabs', () => {
  const tabs = (
    <>
      <TabList>
        <TabItem forTabPane={1}>Item Selected</TabItem>
        <TabItem forTabPane={2}>Item Not Selected</TabItem>
      </TabList>
      <TabContent>
        <TabPane id={1}>Pane 1</TabPane>
        <TabPane id={2}>Pane 2</TabPane>
      </TabContent>
    </>
  );

  it('should open default tab', () => {
    render(<UncontrolledTabs defaultSelectedTab={1}>{tabs}</UncontrolledTabs>);

    const tabItem1 = screen.getByRole('tab', { name: 'Item Selected' });
    const tabItem2 = screen.getByRole('tab', { name: 'Item Not Selected' });
    const tabPane1 = screen.getByRole('tabpanel', { name: 'Item Selected' });

    expect(tabItem1).toHaveClass('is-selected');
    expect(tabItem2).not.toHaveClass('is-selected');
    expect(tabPane1).toHaveClass('is-selected');
  });

  it('should switch tabs by click', async () => {
    render(<UncontrolledTabs defaultSelectedTab={1}>{tabs}</UncontrolledTabs>);

    const tabItem1 = screen.getByRole('tab', { name: 'Item Selected' });
    const tabItem2 = screen.getByRole('tab', { name: 'Item Not Selected' });
    const tabPane1 = screen.getByRole('tabpanel', { name: 'Item Selected' });

    expect(tabItem1).toHaveClass('is-selected');
    expect(tabItem2).not.toHaveClass('is-selected');
    expect(tabPane1).toHaveClass('is-selected');

    user.click(screen.getByText(/Item Not Selected/i));

    await waitFor(() => {
      expect(tabItem1).not.toHaveClass('is-selected');
      expect(tabItem2).toHaveClass('is-selected');
      expect(screen.getByRole('tabpanel', { name: 'Item Not Selected' })).toHaveClass('is-selected');
    });
  });
});
