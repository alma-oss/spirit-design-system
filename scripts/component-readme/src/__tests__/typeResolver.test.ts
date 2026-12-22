import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseTypeLinks } from '../typeLinks';
import { resolvePropTypes } from '../typeResolver';

const links = parseTypeLinks(`
- types: [SizeType]
  text: Size dictionary
  label: dictionary-size
  url: https://example.com/size
- types: [ColorType]
  text: Color
  label: color
  url: https://example.com/color
`);

let directory: string;

beforeEach(() => {
  directory = mkdtempSync(path.join(os.tmpdir(), 'type-resolver-test-'));
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

const resolve = (source: string): Map<string, { markdown: string; links: { label: string }[] }> => {
  const file = path.join(directory, 'Api.ts');

  writeFileSync(file, source);

  return resolvePropTypes(file, { strict: true, skipLibCheck: true, noEmit: true }, links);
};

const component = (declarations: string, props: string): string =>
  `${declarations}\nconst Api = (props: ${props}) => null;\n\nexport default Api;\n`;

describe('resolvePropTypes', () => {
  it('should link a type that is listed', () => {
    const types = resolve(
      component(`type SizeType = 'small' | 'medium';\ninterface Props { size?: SizeType }`, 'Props'),
    );

    expect(types.get('size')?.markdown).toBe('[Size dictionary][dictionary-size]');
    expect(types.get('size')?.links.map(({ label }) => label)).toEqual(['dictionary-size']);
  });

  it('should write the string literals of a union as code', () => {
    const types = resolve(component(`interface Props { type?: 'button' | 'submit' }`, 'Props'));

    expect(types.get('type')?.markdown).toBe('`button` \\| `submit`');
    expect(types.get('type')?.links).toEqual([]);
  });

  it('should follow aliases to the listed types and join links and literals', () => {
    const types = resolve(
      component(
        `type ColorType = 'primary';\ntype Extended = 'neutral' | 'selected';\n` +
          `type TagColor<C> = ColorType | Extended | C;\ninterface Props<C = void> { color?: TagColor<C> }`,
        'Props<void>',
      ),
    );

    expect(types.get('color')?.markdown).toBe('[Color][color] \\| `neutral` \\| `selected`');
  });

  it('should leave out undefined from an optional prop', () => {
    const types = resolve(component(`type SizeType = 'a';\ninterface Props { size?: SizeType | undefined }`, 'Props'));

    expect(types.get('size')?.markdown).toBe('[Size dictionary][dictionary-size]');
  });

  it('should not describe a type that is neither listed nor made of a few string literals', () => {
    const types = resolve(
      component(`interface Props { isDisabled?: boolean; count?: number; onClick?: () => void }`, 'Props'),
    );

    expect(types.has('isDisabled')).toBe(false);
    expect(types.has('count')).toBe(false);
    expect(types.has('onClick')).toBe(false);
  });

  it('should not list more than eight string literals', () => {
    const literals = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'].map((name) => `'${name}'`).join(' | ');
    const types = resolve(component(`interface Props { letter?: ${literals} }`, 'Props'));

    expect(types.has('letter')).toBe(false);
  });

  it('should follow the type that a conditional type resolves to', () => {
    const types = resolve(
      component(
        `type SizeType = 'a';\ntype Size<S> = keyof S extends never ? SizeType : SizeType | S;\n` +
          `interface Props<S = void> { size?: Size<S> }`,
        'Props<void>',
      ),
    );

    expect(types.get('size')?.markdown).toBe('[Size dictionary][dictionary-size]');
  });

  it('should see through NonNullable and SingleOrResponsive to the listed type', () => {
    const types = resolve(
      component(
        `type SizeType = 'a';\ntype Responsive<T> = Partial<Record<'mobile' | 'tablet', T>>;\n` +
          `type SingleOrResponsive<T> = T | Responsive<T>;\n` +
          `interface Props { size?: SingleOrResponsive<NonNullable<SizeType>> }`,
        'Props',
      ),
    );

    expect(types.get('size')?.markdown).toBe('[Size dictionary][dictionary-size]');
  });

  it('should add object next to a listed type when the type also accepts an object', () => {
    const types = resolve(
      component(
        `type SizeType = 'a';\ninterface Props { direction?: NonNullable<SizeType> | { [key: string]: NonNullable<SizeType> } }`,
        'Props',
      ),
    );

    expect(types.get('direction')?.markdown).toBe('[Size dictionary][dictionary-size] \\| `object`');
  });

  it('should not describe a type that is only an object', () => {
    const types = resolve(component(`interface Props { options?: { a: string } }`, 'Props'));

    expect(types.has('options')).toBe(false);
  });
});
