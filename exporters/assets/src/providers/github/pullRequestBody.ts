export const buildPullRequestBody = (brand: string, notes: string): string => {
  const lines = [
    '## Summary',
    '',
    `- synchronize ${brand} SVG icons directly from the configured Figma file`,
    `- add, update, or remove icons to match the configured \`Brand=${brand}\` variants`,
    '',
  ];

  if (notes) {
    lines.push('## Figma Publish Notes', '', notes, '');
  }

  lines.push('This pull request is managed by the Figma asset sync workflow in alma-oss/spirit-design-system.', '');

  return lines.join('\n');
};
