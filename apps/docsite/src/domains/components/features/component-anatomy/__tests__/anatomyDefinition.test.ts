import { type AnatomyPart, parseAnatomyEntry } from '../anatomyDefinition';
import { selectTarget } from '../resolveAnatomyTargets';

const part = (overrides: Partial<AnatomyPart> & Pick<AnatomyPart, 'id'>): AnatomyPart => ({
  label: 'Label',
  target: { selector: '.Label', cardinality: 'one' },
  ...overrides,
});

describe('parseAnatomyEntry', () => {
  const entry = (overrides: Record<string, unknown> = {}) => ({
    label: 'Ok anatomy',
    definition: { id: 'ok', component: 'Ok', parts: [part({ id: 'a' })] },
    example: 'example',
    ...overrides,
  });

  it('should return the entry when the file is valid', () => {
    const value = entry();

    expect(parseAnatomyEntry(value)).toEqual(value);
  });

  it.each([
    ['a duplicate part id', [part({ id: 'a' }), part({ id: 'a' })], 'duplicate part id "a"'],
    ['an empty label', [part({ id: 'a', label: ' ' })], 'must not be empty'],
    ['an empty selector', [part({ id: 'a', target: { selector: '' } })], 'must not be empty'],
    ['a parent that does not exist', [part({ id: 'a', parentId: 'ghost' })], 'missing parent "ghost"'],
    ['a parent cycle', [part({ id: 'a', parentId: 'b' }), part({ id: 'b', parentId: 'a' })], 'parent cycle'],
    ['a negative target index', [part({ id: 'a', target: { selector: '.a', index: -1 } })], 'parts[0].target.index'],
  ])('should report %s', (_name, parts, message) => {
    expect(() => parseAnatomyEntry(entry({ definition: { id: 'x', component: 'X', parts } }))).toThrow(message);
  });

  it('should report an empty definition id', () => {
    const definition = { id: ' ', component: 'X', parts: [part({ id: 'a' })] };

    expect(() => parseAnatomyEntry(entry({ definition }))).toThrow('definition.id');
  });

  it('should throw in development when the definition is invalid', () => {
    expect(() =>
      parseAnatomyEntry(
        entry({ definition: { id: 'bad', component: 'Bad', parts: [part({ id: 'a' }), part({ id: 'a' })] } }),
      ),
    ).toThrow('Invalid anatomy file');
  });

  it('should log and return null in production when the definition is invalid', () => {
    const env = process.env as Record<string, string | undefined>;
    const original = env.NODE_ENV;
    const logError = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    env.NODE_ENV = 'production';

    try {
      jest.isolateModules(() => {
        // The module reads `console.error` on load, so it has to load after the spy is installed.
        // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
        const isolated = require('../anatomyDefinition') as typeof import('../anatomyDefinition');

        expect(isolated.parseAnatomyEntry(entry({ label: undefined }))).toBeNull();
      });

      expect(logError).toHaveBeenCalledWith(expect.stringContaining('Invalid anatomy file'));
    } finally {
      env.NODE_ENV = original;
      logError.mockRestore();
    }
  });

  it.each([
    ['is not an object', null],
    ['has no label', entry({ label: undefined })],
    ['has no example', { label: 'x', definition: entry().definition }],
    ['has no parts', entry({ definition: { id: 'x', component: 'X' } })],
    [
      'has a part without a selector',
      entry({ definition: { id: 'x', component: 'X', parts: [{ id: 'a', label: 'A' }] } }),
    ],
    [
      'has an unknown side',
      entry({ definition: { id: 'x', component: 'X', parts: [part({ id: 'a', side: 'diagonal' as never })] } }),
    ],
  ])('should throw in development when the file %s', (_name, value) => {
    expect(() => parseAnatomyEntry(value)).toThrow('Invalid anatomy file');
  });
});

describe('selectTarget', () => {
  const element = (name: string) => ({ name }) as unknown as Element;

  it('should return missing when nothing matches', () => {
    expect(selectTarget([], part({ id: 'a', target: { selector: '.a', cardinality: 'zero-or-one' } })).status).toBe(
      'missing',
    );
  });

  it('should resolve a single match for a one cardinality', () => {
    const [match] = [element('first')];
    const result = selectTarget([match as Element], part({ id: 'a' }));

    expect(result.status).toBe('resolved');
    expect(result.element).toBe(match);
  });

  it('should flag ambiguity but keep the first element when one is expected and several match', () => {
    const matches = [element('first'), element('second')];
    const result = selectTarget(matches, part({ id: 'a' }));

    expect(result.status).toBe('ambiguous');
    expect(result.element).toBe(matches[0]);
  });

  it('should use the element at the given index when several match', () => {
    const matches = [element('first'), element('second')];
    const result = selectTarget(
      matches,
      part({ id: 'a', target: { selector: '.a', index: 1, cardinality: 'one-or-more' } }),
    );

    expect(result.status).toBe('resolved');
    expect(result.element).toBe(matches[1]);
  });

  it('should return out-of-range when the index is past the matches', () => {
    const result = selectTarget(
      [element('only')],
      part({ id: 'a', target: { selector: '.a', index: 3, cardinality: 'one-or-more' } }),
    );

    expect(result.status).toBe('out-of-range');
    expect(result.element).toBeNull();
  });
});
