import { deliverPullRequest, type PullRequestDeliveryResult } from './deliver';
import { ConfigError } from './errors';
import { appendGitHubStepSummary, formatDeliveryStepSummary } from './output';

export interface DeliverCliDependencies {
  deliver?: typeof deliverPullRequest;
  githubToken?: string;
  writeSummary?: (path: string, contents: string) => Promise<void>;
}

/**
 * Builds the console message for a delivery result, including the pull request number when one was opened or updated.
 *
 * @param label - Name of the delivered changes, for example `Token`.
 * @param result - Delivery outcome.
 */
export const formatDeliveryMessage = (label: string, result: PullRequestDeliveryResult): string => {
  const pullRequest = result.pullRequestNumber === undefined ? '' : ` (pull request #${result.pullRequestNumber})`;

  return result.changed
    ? `${label} changes delivered${pullRequest}.`
    : `No ${label.toLowerCase()} changes to deliver${pullRequest}.`;
};

export const DELIVER_FLAGS_REQUIRING_VALUE = [
  '--app-slug',
  '--base',
  '--body-path',
  '--branch',
  '--commit-message',
  '--out',
  '--owner',
  '--repo',
  '--repository-root',
  '--title',
] as const;

const DELIVER_OPTIONS: Array<[flags: string, description: string]> = [
  ['--app-slug', 'GitHub App slug'],
  ['--base', 'Pull request base branch'],
  ['--body-path', 'Path to the pull request body'],
  ['--branch', 'Automation branch'],
  ['--commit-message', 'Commit message'],
  ['--out', 'Repository-relative synchronized output path'],
  ['--owner', 'Target repository owner'],
  ['--repo', 'Target repository name'],
  ['--repository-root', 'Target repository checkout'],
  ['--title', 'Pull request title'],
];

/**
 * Fails when a flag that needs a value is last or followed by another flag.
 *
 * @param argv - Command line arguments.
 * @param flags - Flags that require a value.
 */
export const assertFlagsHaveValues = (argv: string[], flags: readonly string[]): void => {
  flags.forEach((flag) => {
    const index = argv.indexOf(flag);
    const inlineValue = argv.find((argument) => argument.startsWith(`${flag}=`));

    if (inlineValue === `${flag}=`) {
      throw new ConfigError(`${flag} requires a value.`);
    }

    if (index !== -1) {
      const next = argv[index + 1];

      if (next === undefined || next.startsWith('-')) {
        throw new ConfigError(`${flag} requires a value.`);
      }
    }
  });
};

export const readOption = (
  opts: Record<string, string | boolean | undefined>,
  camelCaseKey: string,
  kebabCaseKey: string,
): string | undefined => {
  const value = opts[camelCaseKey] ?? opts[kebabCaseKey];

  return typeof value === 'string' ? value : undefined;
};

const requireOption = (
  options: Record<string, string | boolean | undefined>,
  camelCaseKey: string,
  kebabCaseKey: string,
): string => {
  const value = readOption(options, camelCaseKey, kebabCaseKey);

  if (!value) {
    throw new ConfigError(`--${kebabCaseKey} is required.`);
  }

  return value;
};

/**
 * Runs a delivery from parsed CLI options. Shared by the `deliver` commands of the assets and tokens exporters.
 *
 * @param optionValues - Parsed `deliver` options.
 * @param options - Injected delivery function and token, mainly for tests.
 * @param label - Name of the delivered changes for the result message, for example `Asset`.
 * @param log - Message output.
 */
export const runDeliver = async (
  optionValues: Record<string, string | boolean | undefined>,
  options: DeliverCliDependencies,
  label: string,
  log: (message: string) => void,
): Promise<void> => {
  const deliver = options.deliver ?? deliverPullRequest;
  const result = await deliver({
    appSlug: requireOption(optionValues, 'appSlug', 'app-slug'),
    base: requireOption(optionValues, 'base', 'base'),
    bodyPath: requireOption(optionValues, 'bodyPath', 'body-path'),
    branch: requireOption(optionValues, 'branch', 'branch'),
    commitMessage: requireOption(optionValues, 'commitMessage', 'commit-message'),
    out: requireOption(optionValues, 'out', 'out'),
    owner: requireOption(optionValues, 'owner', 'owner'),
    repo: requireOption(optionValues, 'repo', 'repo'),
    repositoryRoot: requireOption(optionValues, 'repositoryRoot', 'repository-root'),
    title: requireOption(optionValues, 'title', 'title'),
    token: options.githubToken ?? process.env.GH_TOKEN ?? '',
  });

  log(formatDeliveryMessage(label, result));
  await appendGitHubStepSummary(
    formatDeliveryStepSummary({
      changed: result.changed,
      label,
      pullRequestNumber: result.pullRequestNumber,
    }),
    options.writeSummary,
  );
};

/**
 * Adds the options of the `deliver` command to a sade command.
 *
 * @param command - A sade command that already has a description.
 */
export const addDeliverOptions = <Command extends { option: (flags: string, description: string) => Command }>(
  command: Command,
): Command => DELIVER_OPTIONS.reduce((current, [flags, description]) => current.option(flags, description), command);
