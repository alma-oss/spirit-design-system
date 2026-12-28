/* @jest-environment jsdom */
import { type ComponentPlatforms } from '@local/domains/components/utils/componentPlatforms';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import ComponentStatus from '../ComponentStatus';

jest.mock('../ComponentStatus.scss', () => ({}), { virtual: true });

const platforms: ComponentPlatforms = {
  figma: { status: 'up-to-date' },
  web: { status: 'not-available', tooltip: 'Use the typography utility classes.' },
  react: { status: 'outdated' },
};

// Spirit keeps closed tooltips in the DOM, so read the one that describes the opened button.
const openTooltip = (name: string) => {
  const button = screen.getByRole('button', { name });

  fireEvent.click(button);

  return document.getElementById(button.getAttribute('aria-describedby') ?? '');
};

describe('ComponentStatus', () => {
  it('should mark an experimental component as unstable', () => {
    render(<ComponentStatus isExperimental platforms={platforms} />);

    expect(screen.getByText('Unstable')).toBeTruthy();
  });

  it('should show no stability for a stable component', () => {
    render(<ComponentStatus isExperimental={false} platforms={platforms} />);

    expect(screen.queryByText('Stable')).toBeNull();
    expect(screen.queryByText('Unstable')).toBeNull();
  });

  it('should name the platform and its status on every button', () => {
    render(<ComponentStatus isExperimental={false} platforms={platforms} />);

    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Figma: Up to date',
      'Web Package: Not available',
      'React Package: Outdated',
    ]);
  });

  it('should show the custom text in the tooltip of its platform', () => {
    render(<ComponentStatus isExperimental={false} platforms={platforms} />);

    expect(openTooltip('Web Package: Not available')?.textContent).toBe(
      'Web Package: Not availableUse the typography utility classes.',
    );
  });

  it('should show only the status in the tooltip without a custom text', () => {
    render(<ComponentStatus isExperimental={false} platforms={platforms} />);

    expect(openTooltip('Figma: Up to date')?.textContent).toBe('Figma: Up to date');
  });

  it('should render a link of the custom text', () => {
    render(
      <ComponentStatus
        isExperimental={false}
        platforms={{
          ...platforms,
          web: { status: 'up-to-date', tooltip: 'Available only as [typography helpers](/helpers/typography).' },
        }}
      />,
    );

    const tooltip = openTooltip('Web Package: Up to date');
    const link = screen.getByRole('link', { name: 'typography helpers' });

    expect(tooltip?.textContent).toBe('Web Package: Up to dateAvailable only as typography helpers.');
    expect(tooltip?.contains(link)).toBe(true);
    expect(link.getAttribute('href')).toBe('/helpers/typography');
  });

  it('should keep only one tooltip open', () => {
    render(<ComponentStatus isExperimental={false} platforms={platforms} />);

    const figmaTooltip = openTooltip('Figma: Up to date');
    const reactTooltip = openTooltip('React Package: Outdated');

    expect(figmaTooltip?.classList.contains('is-hidden')).toBe(true);
    expect(reactTooltip?.classList.contains('is-hidden')).toBe(false);
  });

  it('should close the tooltip when focus moves from its link out of the platform', () => {
    render(
      <ComponentStatus
        isExperimental={false}
        platforms={{ ...platforms, web: { status: 'up-to-date', tooltip: '[Helpers](/helpers)' } }}
      />,
    );

    const tooltip = openTooltip('Web Package: Up to date');

    expect(tooltip?.classList.contains('is-hidden')).toBe(false);

    fireEvent.blur(screen.getByRole('link', { name: 'Helpers' }), {
      relatedTarget: screen.getByRole('button', { name: 'React Package: Outdated' }),
    });

    expect(tooltip?.classList.contains('is-hidden')).toBe(true);
  });
});
