import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { restPropsTest, stylePropsTest } from '@local/tests';
import UncontrolledTooltip from '../UncontrolledTooltip';

describe('UncontrolledTooltip', () => {
  stylePropsTest(
    (props: Record<string, unknown>) => (
      <UncontrolledTooltip {...props} id="uncontrolled-tooltip" data-testid="test-tooltip" />
    ),
    'test-tooltip',
  );

  restPropsTest(UncontrolledTooltip, 'div');

  it('should render text children', () => {
    render(<UncontrolledTooltip id="uncontrolled-tooltip">Hello World</UncontrolledTooltip>);

    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });
});
