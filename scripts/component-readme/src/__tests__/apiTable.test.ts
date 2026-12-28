import { filterApiProps, renderApiTable } from '../apiTable';
import { type ApiProp } from '../types';

const tableOf = (props: ApiProp[], options: Parameters<typeof renderApiTable>[1] = {}): string =>
  renderApiTable(props, options).table;

const prop = (overrides: Partial<ApiProp> & { name: string }): ApiProp => ({
  type: 'boolean',
  required: false,
  description: '',
  ...overrides,
});

describe('filterApiProps', () => {
  it('should drop HTML attributes, style props, and context props', () => {
    const names = filterApiProps([
      prop({ name: 'isDisabled', declaredIn: '/repo/packages/web-react/src/types/button.ts' }),
      prop({ name: 'name', declaredIn: '/repo/node_modules/@types/react/index.d.ts' }),
      prop({ name: 'UNSAFE_className' }),
      prop({ name: 'marginTop' }),
      prop({ name: 'hideOn' }),
      prop({ name: 'propsContext' }),
      prop({ name: 'elementType' }),
    ]).map(({ name }) => name);

    expect(names).toEqual(['isDisabled', 'elementType']);
  });

  it('should drop the props that the spec excludes', () => {
    expect(filterApiProps([prop({ name: 'a' }), prop({ name: 'b' })], ['b']).map(({ name }) => name)).toEqual(['a']);
  });
});

describe('renderApiTable', () => {
  it('should render one row per prop, sorted by name', () => {
    const table = tableOf(
      [
        prop({ name: 'size', type: 'ButtonSize', description: 'The size.' }),
        prop({ name: 'color', required: true, description: 'The color.' }),
      ],
      {},
    );

    expect(table.split('\n')).toEqual([
      '| Name | Type | Default | Required | Description |',
      '| --- | --- | --- | --- | --- |',
      '| `color` | `boolean` | — | ✓ | The color. |',
      '| `size` | `ButtonSize` | — | ✕ | The size. |',
    ]);
  });

  it('should show the default value from the JSDoc tag without quotes', () => {
    const table = tableOf(
      [prop({ name: 'color', defaultValue: "'primary'" }), prop({ name: 'isDisabled', defaultValue: 'false' })],
      {},
    );

    expect(table).toContain('| `color` | `boolean` | `primary` |');
    expect(table).toContain('| `isDisabled` | `boolean` | `false` |');
  });

  it('should use the single element of elementType as its default', () => {
    expect(tableOf([prop({ name: 'elementType', type: '"button"' })], {})).toContain('| `button` |');
    expect(tableOf([prop({ name: 'elementType', type: '"a" | "button"' })], {})).toContain('| — |');
  });

  it('should replace the type of a row by a type link keyed by prop name or by type', () => {
    const table = tableOf([prop({ name: 'size', type: 'ButtonSize' }), prop({ name: 'other', type: 'Special' })], {
      typeLinks: { size: '[Size][size]', Special: '[Special][special]' },
    });

    expect(table).toContain('| `size` | [Size][size] |');
    expect(table).toContain('| `other` | [Special][special] |');
  });

  it('should escape pipes and wrap types that contain backticks', () => {
    const table = tableOf(
      [
        prop({ name: 'a', type: '"x" | "y"', description: 'One | two' }),
        prop({ name: 'spacing', type: 'Responsive<`space-${number}`>' }),
      ],
      {},
    );

    expect(table).toContain('| `a` | `"x" \\| "y"` | — | ✕ | One \\| two |');
    expect(table).toContain('| `spacing` | `` Responsive<`space-${number}`> `` |');
  });

  it('should remove the parentheses around a whole function type', () => {
    const table = tableOf(
      [prop({ name: 'onClick', type: '((event: ClickEvent) => void)' }), prop({ name: 'x', type: '(A) | (B)' })],
      {},
    );

    expect(table).toContain('| `onClick` | `(event: ClickEvent) => void` |');
    expect(table).toContain('| `x` | `(A) \\| (B)` |');
  });

  it('should join a multi-line description into one line', () => {
    expect(tableOf([prop({ name: 'a', description: 'First line.\nSecond line.' })], {})).toContain(
      'First line. Second line.',
    );
  });

  it('should show the type resolved from TypeScript when no type link is set', () => {
    const resolvedType = { markdown: '`a` \\| `b`', links: [] };

    expect(tableOf([prop({ name: 'type', type: 'Foo', resolvedType })])).toContain('| `type` | `a` \\| `b` |');
  });

  it('should prefer the type link of the spec over the resolved type', () => {
    const resolvedType = { markdown: '[Size][size]', links: [{ text: 'Size', label: 'size', url: 'https://x/size' }] };
    const { table, links } = renderApiTable([prop({ name: 'size', resolvedType })], {
      typeLinks: { size: '[Own][own]' },
    });

    expect(table).toContain('| `size` | [Own][own] |');
    expect(links).toEqual([]);
  });

  it('should list the links of the resolved types once', () => {
    const link = { text: 'Size', label: 'size', url: 'https://x/size' };
    const resolvedType = { markdown: '[Size][size]', links: [link] };

    expect(renderApiTable([prop({ name: 'a', resolvedType }), prop({ name: 'b', resolvedType })], {}).links).toEqual([
      link,
    ]);
  });

  it('should not list the links of the excluded props', () => {
    const resolvedType = { markdown: '[Size][size]', links: [{ text: 'Size', label: 'size', url: 'https://x/size' }] };

    expect(renderApiTable([prop({ name: 'size', resolvedType })], { exclude: ['size'] }).links).toEqual([]);
  });

  it('should write the type of elementType as ElementType', () => {
    expect(tableOf([prop({ name: 'elementType', type: '"button"' })])).toContain('| `elementType` | `ElementType` |');
  });
});
