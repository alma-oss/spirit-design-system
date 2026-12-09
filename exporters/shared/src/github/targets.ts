import { hasDisjointOutputPaths } from '../config';

import { DISCOVERY_TARGET_LIMIT } from './constants';
import { ConfigError } from './errors';
import { toTargetSlug } from './paths';
import type { RepositoryInspection } from './discover';
import { hasUniqueGitBranches, resolveGitTemplates, type DefaultGitTemplates, type GitTemplates } from './templates';

/** One repository output to synchronize, ready to become a job of a workflow matrix. */
export interface DiscoverTarget {
  base: string;
  branch: string;
  brand: string;
  commitMessage: string;
  configFile: string;
  fileKey?: string;
  out: string;
  owner: string;
  ref: string;
  repo: string;
  slug: string;
  title: string;
}

export interface ConfiguredTarget extends GitTemplates {
  brand: string;
  fileKey?: string;
  out: string;
}

/**
 * Turns the configured targets of one repository into matrix entries: resolves the Git templates and requires unique
 * branches and disjoint output trees. An invalid combination skips the whole repository with a log line.
 *
 * @param inspection - The repository the targets belong to.
 * @param inspection.configFile
 * @param inspection.label
 * @param section - Section-level Git templates, overridden by the target's own.
 * @param inspection.log
 * @param targets - Configured targets of the section.
 * @param inspection.redact
 * @param defaults - Default Git templates of the section.
 * @param inspection.repository
 */
export const resolveDiscoverTargets = (
  { configFile, label, log, redact, repository }: RepositoryInspection,
  section: GitTemplates,
  targets: ConfiguredTarget[],
  defaults: DefaultGitTemplates,
): DiscoverTarget[] => {
  let resolvedTargets: DiscoverTarget[];

  try {
    resolvedTargets = targets.map((target) => {
      // Keep the repository name in the slug so existing assets automation branches stay matched.
      const slug = toTargetSlug(`${repository.name}-${target.out}`);
      const templates = resolveGitTemplates(
        section,
        target,
        { brand: target.brand, out: target.out, owner: repository.owner, repo: repository.name, slug },
        defaults,
      );

      return {
        base: repository.defaultBranch,
        brand: target.brand,
        configFile: configFile.path,
        ...(target.fileKey ? { fileKey: target.fileKey } : {}),
        ref: configFile.ref,
        out: target.out,
        owner: repository.owner,
        repo: repository.name,
        slug,
        ...templates,
      };
    });
  } catch (error) {
    /* istanbul ignore if -- Resolved schema values can only produce ConfigError here. */
    if (!(error instanceof ConfigError)) {
      throw error;
    }

    log(redact ? `Skipping ${label}: invalid Git template configuration.` : `Skipping ${label}: ${error.message}`);

    return [];
  }

  if (!hasDisjointOutputPaths(resolvedTargets)) {
    log(`Skipping ${label}: resolved output directories overlap.`);

    return [];
  }

  if (!hasUniqueGitBranches(resolvedTargets)) {
    log(`Skipping ${label}: resolved git branches are not unique.`);

    return [];
  }

  return resolvedTargets;
};

/**
 * Fails when a run would fan out to more jobs than a single workflow run should create.
 *
 * @param name - Section name for the error message.
 * @param targets - Discovered targets of the section.
 */
export const assertTargetLimit = (name: string, targets: unknown[]): void => {
  if (targets.length > DISCOVERY_TARGET_LIMIT) {
    throw new ConfigError(
      `Discovered ${targets.length} ${name} sync targets, exceeding the limit of ${DISCOVERY_TARGET_LIMIT} per run.`,
    );
  }
};
