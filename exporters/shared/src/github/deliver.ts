import { readFile } from 'node:fs/promises';

import { GITHUB_API_URL } from './contents';
import { ConfigError } from './errors';
import { createGitClient, runGitCommand, type GitCommand } from './git';
import { assertRelativeOutputPath } from './paths';
import { assertSafeGitBranch } from './templates';

const GITHUB_API_VERSION = '2022-11-28';
const SHA_PATTERN = /^[a-f0-9]{40,64}$/i;
const FIXUP_SUBJECT_PATTERN = /^(?:amend|fixup|squash)!/;
const CANNOT_REOPEN_STATUSES = new Set([405, 422]);
const MISSING_PULL_REQUEST_STATUSES = new Set([404, 410]);

export interface PullRequestDeliveryOptions {
  appSlug: string;
  base: string;
  bodyPath: string;
  branch: string;
  commitMessage: string;
  out: string;
  owner: string;
  repo: string;
  repositoryRoot: string;
  title: string;
  token: string;
}

export interface PullRequestDeliveryResult {
  changed: boolean;
  pullRequestNumber?: number;
}

interface PullRequestDeliveryDependencies {
  fetch?: typeof fetch;
  git?: GitCommand;
  readBody?: (path: string) => Promise<string>;
}

type PullRequestState = 'closed' | 'merged' | 'open';

interface ExistingPullRequest {
  number: number;
  state: PullRequestState;
}

interface ExistingBranch {
  pullRequest?: ExistingPullRequest;
  sha?: string;
}

interface PullRequestSummary {
  head?: { sha?: unknown };
  merged_at?: unknown;
  number?: unknown;
  state?: unknown;
  user?: { login?: unknown };
}

interface CompareCommit {
  commit?: { author?: { name?: unknown }; message?: unknown };
  sha?: unknown;
}

const createHeaders = (token: string): Record<string, string> => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
  'User-Agent': 'spirit-exporter',
  'X-GitHub-Api-Version': GITHUB_API_VERSION,
});

const parseJson = async (response: Response, operation: string): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    throw new ConfigError(`GitHub returned an invalid response while ${operation}.`);
  }
};

const isCommitAuthoredByApp = async (
  options: PullRequestDeliveryOptions,
  sha: string,
  fetchImplementation: typeof fetch,
): Promise<boolean> => {
  const { appSlug, owner, repo, token } = options;
  const repositoryUrl = `${GITHUB_API_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const commitResponse = await fetchImplementation(`${repositoryUrl}/git/commits/${encodeURIComponent(sha)}`, {
    headers: createHeaders(token),
  });

  if (!commitResponse.ok) {
    throw new ConfigError(`Unable to inspect the automation commit (${commitResponse.status}).`);
  }

  const commitPayload = (await parseJson(commitResponse, 'inspecting the automation commit')) as {
    author?: { name?: unknown };
  };

  return commitPayload.author?.name === `${appSlug}[bot]`;
};

const classifyOwnedPullRequest = (
  pullRequest: PullRequestSummary,
  appSlug: string,
): ExistingPullRequest | undefined => {
  if (pullRequest.user?.login !== `${appSlug}[bot]` || typeof pullRequest.number !== 'number') {
    return undefined;
  }

  if (typeof pullRequest.merged_at === 'string' && pullRequest.merged_at.trim()) {
    return { number: pullRequest.number, state: 'merged' };
  }

  if (pullRequest.state === 'open' || pullRequest.state === 'closed') {
    return { number: pullRequest.number, state: pullRequest.state };
  }

  return undefined;
};

const inspectExistingBranch = async (
  options: PullRequestDeliveryOptions,
  fetchImplementation: typeof fetch,
): Promise<ExistingBranch> => {
  const { appSlug, branch, owner, repo, token } = options;
  const repositoryUrl = `${GITHUB_API_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const encodedBranch = branch
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  const branchResponse = await fetchImplementation(`${repositoryUrl}/git/ref/heads/${encodedBranch}`, {
    headers: createHeaders(token),
  });

  if (branchResponse.status === 404) {
    return {};
  }

  if (!branchResponse.ok) {
    throw new ConfigError(`Unable to inspect the automation branch (${branchResponse.status}).`);
  }

  const branchPayload = (await parseJson(branchResponse, 'inspecting the automation branch')) as {
    object?: { sha?: unknown };
  };
  const sha = branchPayload.object?.sha;

  if (typeof sha !== 'string' || !SHA_PATTERN.test(sha)) {
    throw new ConfigError('GitHub returned an invalid automation branch revision.');
  }

  const pullsUrl = new URL(`${repositoryUrl}/pulls`);
  pullsUrl.searchParams.set('direction', 'desc');
  pullsUrl.searchParams.set('head', `${owner}:${branch}`);
  pullsUrl.searchParams.set('per_page', '100');
  pullsUrl.searchParams.set('sort', 'updated');
  pullsUrl.searchParams.set('state', 'all');
  const pullsResponse = await fetchImplementation(pullsUrl, { headers: createHeaders(token) });

  if (!pullsResponse.ok) {
    throw new ConfigError(`Unable to inspect automation pull requests (${pullsResponse.status}).`);
  }

  const pullsPayload = await parseJson(pullsResponse, 'inspecting automation pull requests');

  if (!Array.isArray(pullsPayload)) {
    throw new ConfigError('GitHub returned an invalid automation pull request list.');
  }

  const ownedPullRequests = (pullsPayload as PullRequestSummary[]).flatMap((pullRequest) => {
    const classified = classifyOwnedPullRequest(pullRequest, appSlug);

    return classified ? [classified] : [];
  });
  const pullRequest = (['open', 'closed', 'merged'] as const)
    .map((state) => ownedPullRequests.find((candidate) => candidate.state === state))
    .find((candidate): candidate is ExistingPullRequest => candidate !== undefined);

  if (pullRequest) {
    return { pullRequest, sha };
  }

  if (!(await isCommitAuthoredByApp(options, sha, fetchImplementation))) {
    throw new ConfigError('Existing automation branch is not owned by this GitHub App.');
  }

  return { sha };
};

const commitSubject = (message: unknown): string => {
  if (typeof message !== 'string') {
    return '';
  }

  const [subject] = message.split('\n');

  return subject;
};

const originalSyncCommit = (commits: CompareCommit[], appSlug: string): string | undefined => {
  const botCommits = commits.filter(
    (commit): commit is CompareCommit & { sha: string } =>
      typeof commit.sha === 'string' &&
      SHA_PATTERN.test(commit.sha) &&
      commit.commit?.author?.name === `${appSlug}[bot]`,
  );
  const original = botCommits.find((commit) => !FIXUP_SUBJECT_PATTERN.test(commitSubject(commit.commit?.message)));

  return (original ?? botCommits[0])?.sha;
};

/**
 * Finds the first sync commit of the automation branch. Resolves to `undefined` when the branch has no commits ahead of
 * the base, for example a retained branch whose pull request was merged.
 *
 * @param options - Delivery options.
 * @param fetchImplementation - Fetch used for GitHub API requests.
 */
const resolveOriginalSyncCommit = async (
  options: PullRequestDeliveryOptions,
  fetchImplementation: typeof fetch,
): Promise<string | undefined> => {
  const { appSlug, base, branch, owner, repo, token } = options;
  const repositoryUrl = `${GITHUB_API_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const compareUrl = `${repositoryUrl}/compare/${encodeURIComponent(base)}...${encodeURIComponent(branch)}`;
  const compareResponse = await fetchImplementation(compareUrl, { headers: createHeaders(token) });

  if (!compareResponse.ok) {
    throw new ConfigError(`Unable to compare the automation branch (${compareResponse.status}).`);
  }

  const comparePayload = (await parseJson(compareResponse, 'comparing the automation branch')) as {
    commits?: unknown;
    total_commits?: unknown;
  };

  if (!Array.isArray(comparePayload.commits)) {
    throw new ConfigError('GitHub returned an invalid automation comparison.');
  }

  const historyIsTruncated =
    typeof comparePayload.total_commits === 'number' && comparePayload.total_commits > comparePayload.commits.length;

  if (historyIsTruncated) {
    throw new ConfigError('Automation branch history is too large to identify the original sync commit.');
  }

  if (comparePayload.commits.length === 0) {
    return undefined;
  }

  const syncCommit = originalSyncCommit(comparePayload.commits as CompareCommit[], appSlug);

  if (!syncCommit) {
    throw new ConfigError('Unable to find the original sync commit.');
  }

  return syncCommit;
};

const requestGitHub = async (
  fetchImplementation: typeof fetch,
  url: string,
  token: string,
  method: 'PATCH' | 'POST',
  body: Record<string, unknown>,
  operation: string,
): Promise<unknown> => {
  const response = await fetchImplementation(url, {
    body: JSON.stringify(body),
    headers: createHeaders(token),
    method,
  });

  if (!response.ok) {
    throw new ConfigError(`Unable to ${operation} (${response.status}).`);
  }

  return parseJson(response, operation);
};

const requirePullRequestNumber = (payload: unknown): number => {
  const number = (payload as { number?: unknown } | null)?.number;

  if (typeof number !== 'number') {
    throw new ConfigError('GitHub returned an invalid pull request response.');
  }

  return number;
};

export const deliverPullRequest = async (
  options: PullRequestDeliveryOptions,
  dependencies: PullRequestDeliveryDependencies = {},
): Promise<PullRequestDeliveryResult> => {
  const { appSlug, base, bodyPath, branch, commitMessage, out, owner, repo, repositoryRoot, title, token } = options;

  assertSafeGitBranch(branch);
  assertRelativeOutputPath(out);

  if (!token.trim()) {
    throw new ConfigError('GH_TOKEN is required to deliver changes.');
  }

  const fetchImplementation = dependencies.fetch ?? fetch;
  const runGit =
    dependencies.git ??
    ((args: string[], environment?: NodeJS.ProcessEnv) => runGitCommand(repositoryRoot, args, environment));
  const existingBranch = await inspectExistingBranch(options, fetchImplementation);
  const branchRef = `refs/heads/${branch}`;
  const repositoryUrl = `${GITHUB_API_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const authenticatedHeader = Buffer.from(`x-access-token:${token}`).toString('base64');
  const authenticatedEnvironment = {
    GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: 'http.https://github.com/.extraheader',
    GIT_CONFIG_VALUE_0: `AUTHORIZATION: basic ${authenticatedHeader}`,
  };
  // Sparse checkouts are promisor clones, so any Git command may fetch missing objects.
  // Keep the ephemeral App credential on every subprocess without persisting it.
  const git = createGitClient((args) => runGit(args, authenticatedEnvironment));

  let desiredTree = '';

  if (existingBranch.sha) {
    await git.addAll(out);
    desiredTree = await git.writeTree();

    if (!SHA_PATTERN.test(desiredTree)) {
      throw new ConfigError('Git returned an invalid desired tree revision.');
    }

    await git.fetchRef(branchRef);
    const fetchedSha = await git.revParse('FETCH_HEAD');

    if (fetchedSha !== existingBranch.sha) {
      throw new ConfigError('Automation branch changed during delivery.');
    }

    await git.switchToFetched(branch);
    await git.removePath(out);

    if (await git.listTree(desiredTree, out)) {
      await git.restoreFromTree(desiredTree, out);
    }
  }

  const changed = Boolean(await git.status(out));
  const readBody = dependencies.readBody ?? ((filePath: string) => readFile(filePath, 'utf8'));
  const publishPullRequest = async (): Promise<number> => {
    const body = await readBody(bodyPath);
    const { pullRequest } = existingBranch;
    const canReplacePullRequest = (status: number): boolean =>
      MISSING_PULL_REQUEST_STATUSES.has(status) ||
      (pullRequest?.state === 'closed' && changed && CANNOT_REOPEN_STATUSES.has(status));

    if (pullRequest && pullRequest.state !== 'merged') {
      const response = await fetchImplementation(`${repositoryUrl}/pulls/${pullRequest.number}`, {
        body: JSON.stringify({
          body,
          title,
          ...(pullRequest.state === 'closed' ? { state: 'open' } : {}),
        }),
        headers: createHeaders(token),
        method: 'PATCH',
      });

      if (response.ok) {
        const operation = pullRequest.state === 'closed' ? 'reopening the pull request' : 'update the pull request';

        return requirePullRequestNumber(await parseJson(response, operation));
      }

      if (!canReplacePullRequest(response.status)) {
        const operation = pullRequest.state === 'closed' ? 'reopen' : 'update';

        throw new ConfigError(`Unable to ${operation} the pull request (${response.status}).`);
      }
    }

    const payload = await requestGitHub(
      fetchImplementation,
      `${repositoryUrl}/pulls`,
      token,
      'POST',
      { base, body, head: branch, title },
      'create the pull request',
    );

    return requirePullRequestNumber(payload);
  };

  if (!changed) {
    if (existingBranch.sha && !existingBranch.pullRequest) {
      return { changed: false, pullRequestNumber: await publishPullRequest() };
    }

    if (!existingBranch.pullRequest || existingBranch.pullRequest.state === 'merged') {
      return { changed: false };
    }

    return { changed: false, pullRequestNumber: await publishPullRequest() };
  }

  await git.configureIdentity(`${appSlug}[bot]`, `${appSlug}[bot]@users.noreply.github.com`);

  if (existingBranch.sha) {
    const syncCommit = await resolveOriginalSyncCommit(options, fetchImplementation);

    if (syncCommit === undefined) {
      // Nothing of the branch is ahead of the base, so there is no sync commit to fix up: start again from the base.
      await git.fetchRef(`refs/heads/${base}`);
      await git.switchToFetched(branch);
      await git.removePath(out);

      if (await git.listTree(desiredTree, out)) {
        await git.restoreFromTree(desiredTree, out);
      }

      if (!(await git.status(out))) {
        return { changed: false };
      }

      await git.addAll(out);
      await git.commit(commitMessage);
    } else {
      if (!(await git.hasCommit(syncCommit))) {
        await git.fetchCommit(syncCommit);
      }

      await git.addAll(out);
      await git.commitFixup(syncCommit);
    }
  } else {
    await git.switchCreate(branch);
    await git.addAll(out);
    await git.commit(commitMessage);
  }

  const localSha = await git.revParse('HEAD');

  if (!SHA_PATTERN.test(localSha)) {
    throw new ConfigError('Git returned an invalid commit revision.');
  }

  await git.push(branchRef);

  return { changed: true, pullRequestNumber: await publishPullRequest() };
};
