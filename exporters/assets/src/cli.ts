import { appendFile } from 'node:fs/promises';

import {
  appendGitHubStepSummary,
  ensureLibraryPublishWebhooks,
  formatDiscoverStepSummary,
  formatGitHubActionsOutput,
  readOption,
} from '@alma-oss/spirit-exporter-shared/github';

import {
  createBaseProgram,
  registerSyncCommand,
  runCliProgram,
  SYNC_FLAGS_REQUIRING_VALUE,
  type SyncCliDependencies,
} from './cli/shared';
import { loadConfig } from './config';
import { ConfigError } from './errors';
import { discoverFileKeys, discoverPublishTargets } from './providers/github';

interface CliOptions extends SyncCliDependencies {
  discover?: typeof discoverPublishTargets;
  discoverKeys?: typeof discoverFileKeys;
  ensureWebhooks?: typeof ensureLibraryPublishWebhooks;
  logError?: (message: string) => void;
  writeOutput?: (path: string, contents: string) => Promise<void>;
}

interface DiscoverCliOptions {
  fileKey?: string | boolean;
}

interface WebhooksCliOptions {
  dryRun?: string | boolean;
}

/**
 * Reads a boolean flag: the bare flag and `=true` enable it, `=false` disables it, anything else is refused so an
 * ambiguous dry run can never become a live run.
 *
 * @param value - Parsed flag value.
 * @param flag - Flag name for the error message.
 */
const readBooleanFlag = (value: string | boolean | undefined, flag: string): boolean => {
  if (value === undefined || value === false || value === 'false') {
    return false;
  }

  if (value === true || value === 'true') {
    return true;
  }

  throw new ConfigError(`${flag} must be true or false.`);
};

const FLAGS_REQUIRING_VALUE = [...SYNC_FLAGS_REQUIRING_VALUE, '--file-key'];

const createProgram = (options: CliOptions, log: (message: string) => void, logError: (message: string) => void) => {
  return registerSyncCommand(createBaseProgram(), { ...options, log }, (configPath, repositoryRoot) =>
    loadConfig(configPath, { repositoryRoot }),
  )
    .command('webhooks')
    .describe('Create the missing Figma library publish webhooks for every configured file')
    .option('--dry-run', 'Only report the webhooks that would be created')
    .action(async (opts: WebhooksCliOptions) => {
      const optionValues = opts as WebhooksCliOptions & Record<string, string | boolean | undefined>;
      const dryRun = readBooleanFlag(optionValues.dryRun ?? optionValues['dry-run'], '--dry-run');
      const fileKeys = await (options.discoverKeys ?? discoverFileKeys)({
        appId: process.env.GH_APP_CLIENT_ID,
        log: logError,
        privateKey: process.env.GH_APP_PRIVATE_KEY,
        redact: true,
      });

      await (options.ensureWebhooks ?? ensureLibraryPublishWebhooks)({
        dryRun,
        endpoint: process.env.FIGMA_WEBHOOK_ENDPOINT ?? '',
        fetch: options.fetch,
        fileKeys,
        log,
        passcode: process.env.FIGMA_WEBHOOK_PASSCODE ?? '',
        token: options.token ?? process.env.FIGMA_ACCESS_TOKEN ?? '',
      });
    })
    .command('discover')
    .describe('Discover GitHub App repositories that opt into asset or token sync')
    .option('--file-key', 'Only include configs for this Figma file key')
    .action(async (opts: DiscoverCliOptions) => {
      const optionValues = opts as DiscoverCliOptions & Record<string, string | boolean | undefined>;
      const fileKey = readOption(optionValues, 'fileKey', 'file-key') ?? process.env.DISPATCH_FILE_KEY;

      if (process.env.GITHUB_EVENT_NAME === 'repository_dispatch' && !fileKey?.trim()) {
        throw new ConfigError('DISPATCH_FILE_KEY is required for repository_dispatch.');
      }

      const discover = options.discover ?? discoverPublishTargets;
      const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
      const result = await discover({
        appId: process.env.GH_APP_CLIENT_ID,
        fileKey: fileKey || undefined,
        log: logError,
        privateKey: process.env.GH_APP_PRIVATE_KEY,
        redact: isGitHubActions,
      });

      if (process.env.GITHUB_OUTPUT) {
        const writeOutput = options.writeOutput ?? appendFile;
        await writeOutput(
          process.env.GITHUB_OUTPUT,
          formatGitHubActionsOutput({ assets: result.assets, tokens: result.tokens }),
        );
        logError(`Discovered ${result.assets.length} asset and ${result.tokens.length} token sync target(s).`);
      } else {
        log(JSON.stringify(result));
      }

      await appendGitHubStepSummary(
        formatDiscoverStepSummary({
          assetCount: result.assets.length,
          eventName: process.env.GITHUB_EVENT_NAME,
          hasFileKeyFilter: Boolean(fileKey?.trim()),
          tokenCount: result.tokens.length,
        }),
        options.writeSummary,
      );
    });
};

export const runCli = async (argv: string[], options: CliOptions = {}): Promise<void> => {
  const log = options.log ?? console.log;
  const logError = options.logError ?? console.error;

  await runCliProgram(argv, createProgram(options, log, logError), log, FLAGS_REQUIRING_VALUE);
};
