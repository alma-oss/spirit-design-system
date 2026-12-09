import { getComponentHeaderIconLinks } from '../headerIconLinks';

describe('getComponentHeaderIconLinks', () => {
  it('should list the Figma page of the component', () => {
    expect(getComponentHeaderIconLinks({ figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2' })).toEqual([
      { icon: 'link', label: 'Open in Figma', href: 'https://www.figma.com/design/abc/Kit?node-id=1-2' },
    ]);
  });

  it('should list no link without a component Figma page', () => {
    expect(getComponentHeaderIconLinks()).toEqual([]);
    expect(getComponentHeaderIconLinks({})).toEqual([]);
  });
});
