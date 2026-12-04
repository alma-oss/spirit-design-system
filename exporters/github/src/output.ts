/**
 * Formats matrices as GitHub Actions step outputs: for each name a multi-line `<name>-matrix` JSON and a
 * `has-<name>` flag.
 *
 * @param matrices - Matrix entries by section name, for example `assets` or `tokens`.
 */
export const formatGitHubActionsOutput = (matrices: Record<string, unknown[]>): string =>
  Object.entries(matrices)
    .map(([name, include]) => {
      const delimiter = `${name.toUpperCase()}_MATRIX`;

      return `${name}-matrix<<${delimiter}\n${JSON.stringify({ include })}\n${delimiter}\nhas-${name}=${include.length > 0}\n`;
    })
    .join('');
