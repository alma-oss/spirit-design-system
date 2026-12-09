import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { ConfigError } from '@alma-oss/spirit-exporter-shared/config';
import {
  addDeliverOptions,
  appendGitHubStepSummary,
  assertFlagsHaveValues,
  DELIVER_FLAGS_REQUIRING_VALUE,
  formatSyncStepSummary,
  readOption,
  resolvePublishNotes,
  runDeliver,
  type DeliverCliDependencies,
} from '@alma-oss/spirit-exporter-shared/github';
import sade from 'sade';

import packageJson from '../../package.json';
import { FigmaAdapter } from '../adapters/figma';
import type { TokenTarget } from '../config/loadTokenTargets';
import type { TokenCollection } from '../core/types';
import { syncTokenSource } from '../sync/syncTokenSource';
import { buildPullRequestBody } from './body';
import { loadRepositoryTokensConfig } from './loadRepositoryTokensConfig';

export type FetchTokens = (source: { fileKey: string }) => Promise<TokenCollection>;

export interface TokensCliDependencies extends DeliverCliDependencies {
  /** Creates the function that reads a Figma file; replaced in tests. */
  createFetchTokens?: (token: string, onWarning: (message: string) => void) => FetchTokens;
  fetch?: typeof fetch;
  log?: (message: string) => void;
  token?: string;
  writeFile?: (path: string, contents: string) => Promise<void>;
}

interface SyncCliOptions {
  [option: string]: string | boolean | undefined;
}

// Every key `sync` reads, in both spellings sade reports, plus the built-in help and version flags.
const SYNC_OPTION_KEYS = new Set([
  '_',
  'c',
  'config',
  'repository-root',
  'repositoryRoot',
  'file-key',
  'fileKey',
  'brand',
  'out',
  'publish-notes-path',
  'publishNotesPath',
  'body-path',
  'bodyPath',
  'h',
  'help',
  'v',
  'version',
]);

const SYNC_FLAGS_REQUIRING_VALUE = [
  '-c',
  '--config',
  '--repository-root',
  '--file-key',
  '--brand',
  '--out',
  '--publish-notes-path',
  '--body-path',
] as const;

const defaultCreateFetchTokens =
  (token: string, onWarning: (message: string) => void): FetchTokens =>
  (source) =>
    new FigmaAdapter({ token, onWarning }).fetchTokens({ source });

const writeOutputFile = async (filePath: string, contents: string): Promise<void> => {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, contents);
};

const selectTargets = (targets: TokenTarget[], fileKey?: string, brand?: string, out?: string): TokenTarget[] => {
  if (fileKey === undefined && brand === undefined && out === undefined) {
    return targets;
  }

  if (!fileKey || !brand || !out) {
    throw new ConfigError('--file-key, --brand and --out must be used together.');
  }

  const matched = targets.filter(
    (target) => target.fileKey === fileKey && target.brand === brand && target.out === out,
  );

  if (matched.length !== 1) {
    throw new ConfigError(`Unable to find a token target for fileKey=${fileKey} brand=${brand} out=${out}.`);
  }

  return matched;
};

/**
 * Fails on a flag or positional argument `sync` does not know, so a mistyped selector cannot widen the run to every
 * target.
 *
 * @param opts - Parsed `sync` options.
 */
const assertKnownSyncOptions = (opts: SyncCliOptions): void => {
  const unknownFlag = Object.keys(opts).find((key) => !SYNC_OPTION_KEYS.has(key));

  if (unknownFlag) {
    throw new ConfigError(`Unknown option "${unknownFlag}" for sync.`);
  }

  const positionals = (opts as { _?: unknown })._;

  if (Array.isArray(positionals) && positionals.length > 0) {
    throw new ConfigError(`Unexpected argument "${positionals[0]}" for sync.`);
  }
};

const runSync = async (opts: SyncCliOptions, options: TokensCliDependencies, log: (message: string) => void) => {
  assertKnownSyncOptions(opts);

  const repositoryRoot = readOption(opts, 'repositoryRoot', 'repository-root');

  if (!repositoryRoot) {
    throw new ConfigError('--repository-root is required.');
  }

  const config = await loadRepositoryTokensConfig(readOption(opts, 'config', 'c'), path.resolve(repositoryRoot));
  const targets = selectTargets(
    config.targets,
    readOption(opts, 'fileKey', 'file-key'),
    readOption(opts, 'brand', 'brand'),
    readOption(opts, 'out', 'out'),
  );
  const publishNotesPath = readOption(opts, 'publishNotesPath', 'publish-notes-path');
  const bodyPath = readOption(opts, 'bodyPath', 'body-path');
  const figmaToken = options.token ?? process.env.FIGMA_ACCESS_TOKEN ?? '';
  const warnings: string[] = [];
  const fetchTokens = (options.createFetchTokens ?? defaultCreateFetchTokens)(figmaToken, (message) =>
    warnings.push(message),
  );
  const write = options.writeFile ?? writeOutputFile;

  if (targets.length > 1 && (publishNotesPath || bodyPath)) {
    throw new ConfigError(
      '--publish-notes-path and --body-path require selecting one target with --file-key, --brand and --out.',
    );
  }

  if (targets.length === 0) {
    log('No token targets to sync.');
  }

  const summaryLines: string[] = [];

  for (const target of targets) {
    // Publish notes are per Figma file, so they are resolved for each target
    const notes =
      publishNotesPath || bodyPath
        ? await resolvePublishNotes({
            description: process.env.DISPATCH_DESCRIPTION,
            fetch: options.fetch,
            fileKey: target.fileKey,
            logError: log,
            token: figmaToken,
          })
        : '';
    const { changes, generated } = await syncTokenSource({
      source: target,
      repositoryRoot: path.resolve(repositoryRoot),
      fetchTokens,
    });

    if (publishNotesPath) {
      await write(publishNotesPath, notes);
    }

    if (bodyPath) {
      await write(bodyPath, buildPullRequestBody(target.brand, changes, notes));
    }

    log(`${target.brand}: generated ${generated} token files in ${target.out} (${changes.length} changed)`);
    // Counts only: brand and out are masked on the public orchestrator.
    summaryLines.push(`Generated ${generated} token files (${changes.length} changed)`);
  }

  await appendGitHubStepSummary(formatSyncStepSummary({ kind: 'tokens', lines: summaryLines }), options.writeSummary);
  warnings.forEach((warning) => log(`warning: ${warning}`));
};

const createProgram = (options: TokensCliDependencies, log: (message: string) => void) =>
  addDeliverOptions(
    sade('spirit-tokens')
      .version(packageJson.version)
      .describe('Synchronize design tokens from Figma into source repositories')
      .command('sync')
      .describe('Synchronize design tokens from Figma into the configured directories')
      .option('-c, --config', 'Path to the configuration file')
      .option('--repository-root', 'Confine outputs to this repository checkout')
      .option('--file-key', 'Synchronize only the source with this Figma file key')
      .option('--brand', 'Synchronize only the source with this brand')
      .option('--out', 'Synchronize only the source with this output path')
      .option('--publish-notes-path', 'Write Figma publish notes to this file')
      .option('--body-path', 'Write the pull request body to this file')
      .action((opts: SyncCliOptions) => runSync(opts, options, log))
      .command('deliver')
      .describe('Deliver synchronized tokens through an owned pull request'),
  ).action((opts: SyncCliOptions) => runDeliver(opts, options, 'Token', log));

export const runTokensCli = async (argv: string[], options: TokensCliDependencies = {}): Promise<void> => {
  const log = options.log ?? console.log;
  const originalLog = console.log;
  const flags = [...SYNC_FLAGS_REQUIRING_VALUE, ...DELIVER_FLAGS_REQUIRING_VALUE];

  console.log = log;

  try {
    assertFlagsHaveValues(argv, flags);
    const parsed = createProgram(options, log).parse(['node', 'spirit-tokens', ...argv], {
      lazy: true,
      string: [...new Set(flags.map((flag) => flag.replace(/^-+/, '')))],
    });

    if (!parsed) {
      return;
    }

    await parsed.handler.apply(null, parsed.args);
  } finally {
    console.log = originalLog;
  }
};
