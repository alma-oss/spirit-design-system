import type { SyncTokenSourceResult } from '../sync/syncTokenSource';

/**
 * Builds the pull request body: what was synchronized, the changed token files, and the Figma publish notes.
 *
 * @param brand - Brand of the synchronized source.
 * @param changes - Changed files of the sync.
 * @param notes - Figma publish notes, empty when there are none.
 */
export const buildPullRequestBody = (
  brand: string,
  changes: SyncTokenSourceResult['changes'],
  notes: string,
): string => {
  const lines = [
    '## Summary',
    '',
    `- synchronize ${brand} design tokens directly from the configured Figma file`,
    `- ${changes.length} token ${changes.length === 1 ? 'file' : 'files'} changed`,
    '',
  ];

  if (changes.length > 0) {
    lines.push('## Changed Token Files', '', ...changes.map(({ file, type }) => `- \`${file}\` (${type})`), '');
  }

  if (notes) {
    lines.push('## Figma Publish Notes', '', notes, '');
  }

  lines.push('This pull request is managed by the Figma tokens sync workflow in alma-oss/spirit-design-system.', '');

  return lines.join('\n');
};
