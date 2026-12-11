import { writeFile } from 'node:fs/promises';

import {
  appendGitHubStepSummary,
  assertFlagsHaveValues,
  formatSyncStepSummary,
  readOption,
  resolvePublishNotes,
} from '@alma-oss/spirit-exporter-shared/github';
import sade from 'sade';

import packageJson from '../../package.json';
import { filterTargets } from '../config/resolve';
import { ConfigError } from '../errors';
import { syncAssets } from '../sync';
import type { ChangeType, ResolvedAssetsConfig, SyncResult } from '../types';

interface SyncCliOptions {
  bodyPath?: string | boolean;
  brand?: string | boolean;
  config?: string | boolean;
  out?: string | boolean;
  publishNotesPath?: string | boolean;
  repositoryRoot?: string | boolean;
}

export interface SyncCliDependencies {
  fetch?: typeof fetch;
  log?: (message: string) => void;
  resolveNotes?: typeof resolvePublishNotes;
  sync?: typeof syncAssets;
  token?: string;
  writeFile?: (path: string, contents: string) => Promise<void>;
  writeSummary?: (path: string, contents: string) => Promise<void>;
}

export type LoadSyncConfig = (
  configPath: string | undefined,
  repositoryRoot: string | undefined,
) => Promise<ResolvedAssetsConfig>;

export const SYNC_FLAGS_REQUIRING_VALUE = [
  '-c',
  '--config',
  '--repository-root',
  '--brand',
  '--out',
  '--publish-notes-path',
  '--body-path',
] as const;

const buildPullRequestBody = (brand: string, notes: string): string => {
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

const countChangesByType = (target: SyncResult['targets'][number], type: ChangeType): number =>
  target.changes.filter((change) => change.type === type).length;

const summarizeTarget = (target: SyncResult['targets'][number]): { log: string; summary: string } => {
  const added = countChangesByType(target, 'added');
  const updated = countChangesByType(target, 'updated');
  const deleted = countChangesByType(target, 'deleted');
  const counts = `${added} added, ${updated} updated, ${deleted} deleted`;

  return {
    log: `${target.brand}: exported ${target.exported} assets to ${target.out} (${counts})`,
    // Counts only: brand and out are masked on the public orchestrator.
    summary: `Exported ${target.exported} assets (${counts})`,
  };
};

const printResult = async (
  result: SyncResult,
  log: (message: string) => void,
  writeSummary?: (path: string, contents: string) => Promise<void>,
): Promise<void> => {
  const summaries = result.targets.map(summarizeTarget);

  summaries.forEach(({ log: message }) => log(message));
  await appendGitHubStepSummary(
    formatSyncStepSummary({ kind: 'assets', lines: summaries.map(({ summary }) => summary) }),
    writeSummary,
  );
};

export const createBaseProgram = () =>
  sade('spirit-assets').version(packageJson.version).describe(packageJson.description);

export const registerSyncCommand = (
  program: ReturnType<typeof createBaseProgram>,
  options: SyncCliDependencies & { log: (message: string) => void },
  loadSyncConfig: LoadSyncConfig,
  requireRepositoryRoot = false,
) =>
  program
    .command('sync')
    .describe('Synchronize assets from Figma into configured directories')
    .option('-c, --config', 'Path to the configuration file')
    .option('--repository-root', 'Confine outputs to this repository checkout')
    .option('--brand', 'Synchronize only this brand')
    .option('--out', 'Synchronize only this output path')
    .option('--publish-notes-path', 'Write Figma publish notes to this file')
    .option('--body-path', 'Write the pull request body to this file')
    .action(async (opts: SyncCliOptions) => {
      const optionValues = opts as SyncCliOptions & Record<string, string | boolean | undefined>;
      const configPath = readOption(optionValues, 'config', 'c');
      const repositoryRoot = readOption(optionValues, 'repositoryRoot', 'repository-root');
      const brand = readOption(optionValues, 'brand', 'brand');
      const out = readOption(optionValues, 'out', 'out');
      const publishNotesPath = readOption(optionValues, 'publishNotesPath', 'publish-notes-path');
      const bodyPath = readOption(optionValues, 'bodyPath', 'body-path');

      if (requireRepositoryRoot && !repositoryRoot) {
        throw new ConfigError('--repository-root is required.');
      }

      const loadedConfig = await loadSyncConfig(configPath, repositoryRoot);
      const config = filterTargets(loadedConfig, brand, out);

      if (bodyPath && config.targets.length !== 1) {
        throw new ConfigError('--body-path requires selecting one target with --brand and --out.');
      }

      const writeOutput = options.writeFile ?? writeFile;
      let notes = '';

      if (publishNotesPath || bodyPath) {
        const resolveNotes = options.resolveNotes ?? resolvePublishNotes;
        notes = await resolveNotes({
          description: process.env.DISPATCH_DESCRIPTION,
          fetch: options.fetch,
          fileKey: loadedConfig.fileKey,
          logError: options.log,
          token: options.token ?? process.env.FIGMA_ACCESS_TOKEN,
        });

        if (publishNotesPath) {
          await writeOutput(publishNotesPath, notes);
        }
      }

      const sync = options.sync ?? syncAssets;
      const result = await sync({
        config,
        fetch: options.fetch,
        token: options.token ?? process.env.FIGMA_ACCESS_TOKEN ?? '',
      });

      if (bodyPath) {
        await writeOutput(bodyPath, buildPullRequestBody(config.targets[0].brand, notes));
      }

      await printResult(result, options.log, options.writeSummary);
    });

export const runCliProgram = async (
  argv: string[],
  program: ReturnType<typeof createBaseProgram>,
  log: (message: string) => void,
  flagsRequiringValue: readonly string[],
): Promise<void> => {
  const originalLog = console.log;
  const processArgv = ['node', 'spirit-assets', ...argv];

  console.log = log;

  try {
    assertFlagsHaveValues(argv, flagsRequiringValue);
    const stringOptions = flagsRequiringValue.map((flag) => flag.replace(/^-+/, ''));
    const parsed = program.parse(processArgv, { lazy: true, string: stringOptions });

    if (!parsed) {
      return;
    }

    await parsed.handler.apply(null, parsed.args);
  } finally {
    console.log = originalLog;
  }
};
