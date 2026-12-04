import { DiagnosticCollector } from '../diagnostics';
import { FigmaExportError } from '../FigmaExportError';

describe('DiagnosticCollector', () => {
  it('should keep each warning and error once', () => {
    const diagnostics = new DiagnosticCollector();

    diagnostics.warn('once');
    diagnostics.warn('once');
    diagnostics.error('boom');
    diagnostics.error('boom');

    expect(diagnostics.warnings).toEqual(['once']);
    expect(diagnostics.errors).toEqual(['boom']);
  });

  it('should throw an aggregated export error', () => {
    const diagnostics = new DiagnosticCollector();

    diagnostics.error('first');
    diagnostics.error('second');

    expect(() => diagnostics.throwIfErrors()).toThrow(FigmaExportError);
    expect(() => diagnostics.throwIfErrors()).toThrow(/- first[\s\S]*- second/);
  });

  it('should do nothing when there are no errors', () => {
    expect(() => new DiagnosticCollector().throwIfErrors()).not.toThrow();
  });
});
