import { GIT_TEMPLATE_PLACEHOLDERS } from './constants';
import { ConfigError } from './errors';
import { toTargetSlug } from './paths';

export interface GitTemplates {
  branch?: string;
  commitMessage?: string;
  pullRequestTitle?: string;
}

export interface DefaultGitTemplates {
  branch: string;
  commitMessage: string;
  pullRequestTitle: string;
}

const PLACEHOLDER_PATTERN = new RegExp(`\\{(${GIT_TEMPLATE_PLACEHOLDERS.join('|')})\\}`, 'g');
const SAFE_GIT_BRANCH = /^[A-Za-z0-9._/-]+$/;

export interface GitTemplateContext {
  brand: string;
  out: string;
  owner: string;
  repo: string;
  slug: string;
}

export interface ResolvedGitTemplates {
  branch: string;
  commitMessage: string;
  title: string;
}

const interpolate = (
  template: string,
  context: GitTemplateContext,
  { slugifyBrandAndOut = false }: { slugifyBrandAndOut?: boolean } = {},
): string =>
  template.replace(PLACEHOLDER_PATTERN, (_match, token: keyof GitTemplateContext) => {
    const value = context[token];

    if (slugifyBrandAndOut && (token === 'brand' || token === 'out')) {
      return toTargetSlug(value);
    }

    return value;
  });

export const assertSafeGitBranch = (branch: string): string => {
  if (!branch) {
    throw new ConfigError('Resolved git branch is empty.');
  }

  const segments = branch.split('/');
  const hasInvalidSegment = segments.some(
    (segment) => !segment || segment.startsWith('.') || segment.endsWith('.') || segment.endsWith('.lock'),
  );

  if (
    branch.length > 255 ||
    branch.includes('..') ||
    branch.startsWith('/') ||
    branch.startsWith('-') ||
    hasInvalidSegment ||
    !SAFE_GIT_BRANCH.test(branch)
  ) {
    throw new ConfigError(`Resolved git branch is not a safe git ref: ${branch}`);
  }

  return branch;
};

export const hasUniqueGitBranches = (targets: Array<{ branch: string }>): boolean =>
  new Set(targets.map((target) => target.branch)).size === targets.length;

export const resolveGitTemplates = (
  section: GitTemplates,
  target: GitTemplates,
  context: GitTemplateContext,
  defaults: DefaultGitTemplates,
): ResolvedGitTemplates => {
  const branchTemplate = target.branch ?? section.branch ?? defaults.branch;
  const commitMessageTemplate = target.commitMessage ?? section.commitMessage ?? defaults.commitMessage;
  const pullRequestTitleTemplate = target.pullRequestTitle ?? section.pullRequestTitle ?? defaults.pullRequestTitle;

  const commitMessage = interpolate(commitMessageTemplate, context).trim();
  const title = interpolate(pullRequestTitleTemplate, context).trim();

  if (!commitMessage) {
    throw new ConfigError('Resolved git commit message is empty.');
  }

  if (!title) {
    throw new ConfigError('Resolved git pull request title is empty.');
  }

  return {
    branch: assertSafeGitBranch(interpolate(branchTemplate, context, { slugifyBrandAndOut: true }).trim()),
    commitMessage,
    title,
  };
};
