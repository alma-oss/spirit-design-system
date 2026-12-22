/* @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { type AnatomyEntry } from '../anatomyDefinition';
import ComponentAnatomy from '../ComponentAnatomy';

jest.mock('../ComponentAnatomy.scss', () => ({}));

const anatomy: AnatomyEntry = {
  label: 'Test anatomy',
  definition: {
    id: 'test',
    component: 'Test',
    parts: [
      { id: 'card', label: 'Card part', target: { selector: '.Card' } },
      { id: 'title', label: 'Title part', target: { selector: '.Title' } },
      {
        id: 'footer',
        label: 'Footer part',
        optional: true,
        target: { selector: '.Footer', cardinality: 'zero-or-one' },
      },
    ],
  },
  example: (
    <div className="Card">
      <h2 className="Title">Example title</h2>
      <button type="button">Example action</button>
    </div>
  ),
};

const activeClass = 'ComponentAnatomy__legendButton--active';
const getLegendButton = (name: string) => screen.getByRole('button', { name: new RegExp(name) });

describe('ComponentAnatomy', () => {
  beforeEach(() => {
    // jsdom has no layout, so every element gets the same visible box.
    jest.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 800, 400));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should highlight a part while its legend button is hovered', () => {
    render(<ComponentAnatomy anatomy={anatomy} />);

    fireEvent.mouseEnter(getLegendButton('Title part'));

    expect(getLegendButton('Title part').classList).toContain(activeClass);

    fireEvent.mouseLeave(getLegendButton('Title part'));

    expect(getLegendButton('Title part').classList).not.toContain(activeClass);
  });

  it('should highlight a part while its legend button is focused', () => {
    render(<ComponentAnatomy anatomy={anatomy} />);

    fireEvent.focus(getLegendButton('Title part'));

    expect(getLegendButton('Title part').classList).toContain(activeClass);

    fireEvent.blur(getLegendButton('Title part'));

    expect(getLegendButton('Title part').classList).not.toContain(activeClass);
  });

  it('should toggle the pressed state on click', () => {
    render(<ComponentAnatomy anatomy={anatomy} />);

    fireEvent.click(getLegendButton('Title part'));

    expect(getLegendButton('Title part').getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(getLegendButton('Title part'));

    expect(getLegendButton('Title part').getAttribute('aria-pressed')).toBe('false');
  });

  it('should highlight the most specific part hovered in the preview, even when another part has focus', () => {
    render(<ComponentAnatomy anatomy={anatomy} />);

    fireEvent.focus(getLegendButton('Card part'));
    fireEvent.mouseOver(screen.getByText('Example title'));

    expect(getLegendButton('Title part').classList).toContain(activeClass);
    expect(getLegendButton('Card part').classList).not.toContain(activeClass);
  });

  it('should highlight the part that contains the focused element of the preview', () => {
    render(<ComponentAnatomy anatomy={anatomy} />);

    fireEvent.focus(screen.getByText('Example action'));

    expect(getLegendButton('Card part').classList).toContain(activeClass);
  });

  it('should mark rendered parts and explain an optional part that is not shown', async () => {
    const { container } = render(<ComponentAnatomy anatomy={anatomy} />);

    await waitFor(() => expect(container.querySelectorAll('.ComponentAnatomy__marker')).toHaveLength(2));

    expect(getLegendButton('Footer part').textContent).toContain('Not shown in this example.');
    expect(getLegendButton('Title part').textContent).not.toContain('Not shown in this example.');
  });

  it('should warn once about an ambiguous selector', async () => {
    const logWarning = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const definition = {
      ...anatomy.definition,
      parts: [{ id: 'card', label: 'Card part', target: { selector: '.Card, .Title' } }],
    };

    render(<ComponentAnatomy anatomy={{ ...anatomy, definition }} />);

    await waitFor(() => expect(logWarning).toHaveBeenCalledWith(expect.stringContaining('is ambiguous')));

    fireEvent(window, new Event('resize'));
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });

    expect(logWarning).toHaveBeenCalledTimes(1);
  });
});
