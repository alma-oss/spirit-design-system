/* @jest-environment jsdom */
import { type AnatomyDefinition, type AnatomyTarget } from '../anatomyDefinition';
import { findPartIdAt, resolveAnatomyTargets } from '../resolveAnatomyTargets';

const define = (targets: Record<string, AnatomyTarget>): AnatomyDefinition => ({
  id: 'test',
  component: 'Test',
  parts: Object.entries(targets).map(([id, target]) => ({ id, label: id, target })),
});

const renderPreview = (html: string): HTMLElement => {
  document.body.innerHTML = `<p class="Title">Outside</p><div id="preview">${html}</div>`;

  return document.getElementById('preview') as HTMLElement;
};

describe('resolveAnatomyTargets', () => {
  it('should ignore matching elements outside the preview', () => {
    const preview = renderPreview('<h2 class="Title">Inside</h2>');
    const [title] = resolveAnatomyTargets(preview, define({ title: { selector: '.Title' } }));

    expect(title?.status).toBe('resolved');
    expect(title?.element?.textContent).toBe('Inside');
  });

  it('should resolve an invalid selector as missing', () => {
    const [broken] = resolveAnatomyTargets(renderPreview('<p>Text</p>'), define({ broken: { selector: '..[' } }));

    expect(broken).toMatchObject({ element: null, status: 'missing' });
  });

  it.each([
    ['one', 0, 'missing'],
    ['one', 1, 'resolved'],
    ['one', 2, 'ambiguous'],
    ['zero-or-one', 0, 'missing'],
    ['zero-or-one', 1, 'resolved'],
    ['zero-or-one', 2, 'ambiguous'],
    ['one-or-more', 0, 'missing'],
    ['one-or-more', 2, 'resolved'],
    ['zero-or-more', 0, 'missing'],
    ['zero-or-more', 2, 'resolved'],
  ] as const)('should map cardinality %s with %i matches to %s', (cardinality, count, status) => {
    const preview = renderPreview('<i class="Item"></i>'.repeat(count));
    const [item] = resolveAnatomyTargets(preview, define({ item: { selector: '.Item', cardinality } }));

    expect(item?.status).toBe(status);
  });
});

describe('findPartIdAt', () => {
  const definition = define({ title: { selector: '.Title' }, card: { selector: '.Card' } });
  const html = '<article class="Card"><h2 class="Title"><b>Title</b></h2><p>Text</p></article><hr />';

  it.each([
    ['the most specific part around the node', 'b', 'title'],
    ['the parent part when no nested part contains the node', '.Card > p', 'card'],
    ['null outside of every part', 'hr', null],
  ])('should return %s', (_name, selector, expected) => {
    const preview = renderPreview(html);

    expect(findPartIdAt(preview, definition, preview.querySelector(selector) as Element)).toBe(expected);
  });
});
