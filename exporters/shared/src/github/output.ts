import { appendFile } from 'node:fs/promises';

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

export interface DiscoverStepSummaryOptions {
  assetCount: number;
  eventName?: string;
  hasFileKeyFilter: boolean;
  tokenCount: number;
}

/**
 * Markdown for the router discover job. Counts and trigger only — no repository or file-key values, so the public
 * orchestrator summary stays free of private target metadata.
 *
 * @param options - Discovered target counts and how the run was started.
 * @param options.assetCount
 * @param options.eventName
 * @param options.hasFileKeyFilter
 * @param options.tokenCount
 */
export const formatDiscoverStepSummary = ({
  assetCount,
  eventName,
  hasFileKeyFilter,
  tokenCount,
}: DiscoverStepSummaryOptions): string => {
  const trigger = eventName?.trim() || 'unknown';
  const lines = [
    '### Figma library publish — discovery',
    '',
    '| | |',
    '| --- | --- |',
    `| Trigger | \`${trigger}\` |`,
    `| File key filter | ${hasFileKeyFilter ? 'set' : 'all configured targets'} |`,
    `| Asset targets | ${assetCount} |`,
    `| Token targets | ${tokenCount} |`,
    '',
  ];

  if (assetCount === 0 && tokenCount === 0) {
    lines.push('No sync targets matched this publish.', '');
  } else if (assetCount === 0) {
    lines.push('Assets sync skipped; tokens sync will run.', '');
  } else if (tokenCount === 0) {
    lines.push('Tokens sync skipped; assets sync will run.', '');
  }

  return `${lines.join('\n')}\n`;
};

export interface SyncStepSummaryOptions {
  kind: 'assets' | 'tokens';
  lines: string[];
}

/**
 * Markdown for one sync job. Callers must pass privacy-safe lines (counts only; no owner, repo, path, or file key).
 *
 * @param options.kind - Which exporter produced the lines.
 * @param options.lines - Bullet contents without a leading dash.
 * @param root0
 * @param root0.kind
 * @param root0.lines
 */
export const formatSyncStepSummary = ({ kind, lines }: SyncStepSummaryOptions): string => {
  const title = kind === 'assets' ? 'Assets sync' : 'Tokens sync';
  const bullets = lines.length > 0 ? lines.map((line) => `- ${line}`) : ['- No targets synchronized'];

  return [`### ${title}`, '', ...bullets, '', ''].join('\n');
};

export interface DeliveryStepSummaryOptions {
  changed: boolean;
  label: string;
  pullRequestNumber?: number;
}

/**
 * Markdown for the pull-request delivery step.
 *
 * @param options - Delivery result and the human label (`Asset` / `Token`).
 * @param options.changed
 * @param options.label
 * @param options.pullRequestNumber
 */
export const formatDeliveryStepSummary = ({
  changed,
  label,
  pullRequestNumber,
}: DeliveryStepSummaryOptions): string => {
  const result = changed ? `${label} changes delivered` : `No ${label.toLowerCase()} file changes`;
  const pullRequest =
    pullRequestNumber === undefined ? 'none' : `#${pullRequestNumber}${changed ? '' : ' (refreshed)'}`;

  return [
    '### Delivery',
    '',
    '| | |',
    '| --- | --- |',
    `| Result | ${result} |`,
    `| Pull request | ${pullRequest} |`,
    '',
    '',
  ].join('\n');
};

/**
 * Appends markdown to `$GITHUB_STEP_SUMMARY` when the Actions runner provides it.
 *
 * @param contents - Markdown to append.
 * @param write - File writer, mainly for tests.
 */
export const appendGitHubStepSummary = async (
  contents: string,
  write: (path: string, contents: string) => Promise<void> = appendFile,
): Promise<void> => {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;

  if (!summaryPath) {
    return;
  }

  await write(summaryPath, contents);
};
