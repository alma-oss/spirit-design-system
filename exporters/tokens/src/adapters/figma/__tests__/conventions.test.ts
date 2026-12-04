import { TokenTypeEnum } from '../../../core/types';
import { figmaVariable } from '../__fixtures__/figmaVariable';
import { CSS_VARIABLE_PREFIX } from '../constants';
import { classifyVariable } from '../conventions';
import { DiagnosticCollector } from '../diagnostics';

describe('classifyVariable', () => {
  it('should skip boolean variables with a warning', () => {
    const diagnostics = new DiagnosticCollector();

    expect(classifyVariable(figmaVariable({ name: 'Flag', resolvedType: 'BOOLEAN' }), diagnostics)).toBeUndefined();
    expect(diagnostics.warnings[0]).toMatch(/Skipping boolean variable/);
  });

  it('should map WIDTH_HEIGHT max-width to Size', () => {
    expect(
      classifyVariable(
        figmaVariable({ name: 'Layout/max-width', scopes: ['WIDTH_HEIGHT'] }),
        new DiagnosticCollector(),
      ),
    ).toEqual({ type: TokenTypeEnum.Size, unit: 'px' });
  });

  it('should report conflicting scope and path group types', () => {
    const diagnostics = new DiagnosticCollector();

    expect(
      classifyVariable(figmaVariable({ name: 'Spacing/100', scopes: ['CORNER_RADIUS'] }), diagnostics),
    ).toBeUndefined();
    expect(diagnostics.errors[0]).toMatch(/conflicting type from scope/);
  });

  it('should keep the CSS variable prefix string token', () => {
    expect(
      classifyVariable(
        figmaVariable({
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
        figmaVariable({ name: 'Typography/Font Family', resolvedType: 'STRING', scopes: ['FONT_FAMILY'] }),
        new DiagnosticCollector(),
      ),
    ).toBeUndefined();
  });
});
