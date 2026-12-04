import { TokenTypeEnum } from '../../../core/types';
import { CSS_VARIABLE_PREFIX } from '../constants';
import { classifyVariable } from '../conventions';
import { DiagnosticCollector } from '../diagnostics';
import type { FigmaVariable } from '../types';

const variable = (overrides: Partial<FigmaVariable> & Pick<FigmaVariable, 'name'>): FigmaVariable =>
  ({
    id: 'v1',
    key: 'key-v1',
    resolvedType: 'FLOAT',
    collectionId: 'c-global',
    defaultModeId: 'g1',
    valuesByMode: { g1: 1 },
    scopes: [],
    remote: false,
    deletedButReferenced: false,
    ...overrides,
  }) as FigmaVariable;

describe('classifyVariable', () => {
  it('should skip boolean variables with a warning', () => {
    const diagnostics = new DiagnosticCollector();

    expect(classifyVariable(variable({ name: 'Flag', resolvedType: 'BOOLEAN' }), diagnostics)).toBeUndefined();
    expect(diagnostics.warnings[0]).toMatch(/Skipping boolean variable/);
  });

  it('should map WIDTH_HEIGHT max-width to Size', () => {
    expect(
      classifyVariable(variable({ name: 'Layout/max-width', scopes: ['WIDTH_HEIGHT'] }), new DiagnosticCollector()),
    ).toEqual({ type: TokenTypeEnum.Size, unit: 'px' });
  });

  it('should report conflicting scope and path group types', () => {
    const diagnostics = new DiagnosticCollector();

    expect(classifyVariable(variable({ name: 'Spacing/100', scopes: ['CORNER_RADIUS'] }), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/conflicting type from scope/);
  });

  it('should keep the CSS variable prefix string token', () => {
    expect(
      classifyVariable(
        variable({
          name: `Config/${CSS_VARIABLE_PREFIX}`,
          resolvedType: 'STRING',
          scopes: ['FONT_FAMILY'],
        }),
        new DiagnosticCollector(),
      ),
    ).toEqual({ type: TokenTypeEnum.String });
  });

  it('should skip style-binding strings that are not the prefix', () => {
    expect(
      classifyVariable(
        variable({ name: 'Typography/Font Family', resolvedType: 'STRING', scopes: ['FONT_FAMILY'] }),
        new DiagnosticCollector(),
      ),
    ).toBeUndefined();
  });
});
