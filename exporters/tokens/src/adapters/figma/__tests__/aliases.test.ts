import { figmaVariable } from '../__fixtures__/figmaVariable';
import { indexVariables, resolveVariableValue, resolvedValueToNumber } from '../aliases';
import { DiagnosticCollector } from '../diagnostics';

describe('aliases', () => {
  it('should report a missing mode value', () => {
    const diagnostics = new DiagnosticCollector();
    const subject = figmaVariable({ id: 'v1', name: 'Spacing/100', valuesByMode: {} });

    expect(resolveVariableValue(subject, 'g1', indexVariables([subject]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/has no value for mode g1/);
  });

  it('should report a missing alias target', () => {
    const diagnostics = new DiagnosticCollector();
    const subject = figmaVariable({
      id: 'v1',
      name: 'Spacing/100',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'missing' } },
    });

    expect(resolveVariableValue(subject, 'g1', indexVariables([subject]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/aliases missing variable missing/);
  });

  it('should report an alias cycle', () => {
    const diagnostics = new DiagnosticCollector();
    const a = figmaVariable({
      id: 'a',
      name: 'A',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'b' } },
    });
    const b = figmaVariable({
      id: 'b',
      name: 'B',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'a' } },
    });

    expect(resolveVariableValue(a, 'g1', indexVariables([a, b]), diagnostics)).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/Alias cycle detected/);
  });

  it('should fall back to the default mode when the requested mode has no value', () => {
    const diagnostics = new DiagnosticCollector();
    const subject = figmaVariable({
      id: 'v1',
      name: 'Spacing/100',
      defaultModeId: 'g1',
      valuesByMode: { g1: 8 },
    });

    expect(resolveVariableValue(subject, 'missing-mode', indexVariables([subject]), diagnostics)).toBe(8);
    expect(diagnostics.errors).toHaveLength(0);
  });

  it('should resolve a successful alias chain to a concrete value', () => {
    const diagnostics = new DiagnosticCollector();
    const base = figmaVariable({ id: 'base', name: 'Radius/base', valuesByMode: { g1: 4 } });
    const alias = figmaVariable({
      id: 'alias',
      name: 'Radius/200',
      valuesByMode: { g1: { type: 'VARIABLE_ALIAS', id: 'base' } },
    });

    expect(resolveVariableValue(alias, 'g1', indexVariables([alias, base]), diagnostics)).toBe(4);
    expect(diagnostics.errors).toHaveLength(0);
  });

  it('should return a number from resolvedValueToNumber as-is', () => {
    expect(resolvedValueToNumber(8)).toBe(8);
  });

  it('should return undefined from resolvedValueToNumber for non-numbers', () => {
    expect(resolvedValueToNumber({ r: 1, g: 0, b: 0, a: 1 })).toBeUndefined();
  });
});
