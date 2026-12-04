import { indexVariables, resolveVariableValue, resolvedValueToNumber } from '../aliases';
import { DiagnosticCollector } from '../diagnostics';
import type { FigmaVariable } from '../types';

const variable = (overrides: Partial<FigmaVariable> & Pick<FigmaVariable, 'id' | 'name'>): FigmaVariable =>
  ({
    key: `key-${overrides.id}`,
    resolvedType: 'FLOAT',
    collectionId: 'c-global',
    defaultModeId: 'g1',
    valuesByMode: {},
    scopes: [],
    remote: false,
    deletedButReferenced: false,
    ...overrides,
  }) as FigmaVariable;

describe('aliases', () => {
  it('should report a missing mode value', () => {
    const diagnostics = new DiagnosticCollector();
    const subject = variable({ id: 'v1', name: 'Spacing/100', valuesByMode: {} });

    expect(resolveVariableValue(subject, 'g1', indexVariables([subject]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/has no value for mode g1/);
  });

  it('should report a missing alias target', () => {
    const diagnostics = new DiagnosticCollector();
    const subject = variable({
      id: 'v1',
      name: 'Spacing/100',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'missing' } },
    });

    expect(resolveVariableValue(subject, 'g1', indexVariables([subject]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/aliases missing variable missing/);
  });

  it('should report an alias cycle', () => {
    const diagnostics = new DiagnosticCollector();
    const a = variable({
      id: 'a',
      name: 'A',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'b' } },
    });
    const b = variable({
      id: 'b',
      name: 'B',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'a' } },
    });

    expect(resolveVariableValue(a, 'g1', indexVariables([a, b]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/Alias cycle detected/);
  });

  it('should return undefined from resolvedValueToNumber for non-numbers', () => {
    expect(resolvedValueToNumber({ r: 1, g: 0, b: 0, a: 1 })).toBeUndefined();
  });
});
