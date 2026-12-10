import type { DefaultGitTemplates } from './templates';

/** Branch, commit and pull request templates used when a repository sets none under `assets`. */
export const DEFAULT_ASSETS_GIT_TEMPLATES = {
  branch: 'chore/figma-icons-sync-{slug}',
  commitMessage: 'chore(icons): sync {brand} icons from Figma',
  pullRequestTitle: 'Chore(icons): Sync {brand} icons from Figma',
} as const satisfies DefaultGitTemplates;

/** Branch, commit and pull request templates used when a repository sets none under `tokens`. */
export const DEFAULT_TOKENS_GIT_TEMPLATES = {
  branch: 'chore/figma-tokens-sync-{slug}',
  commitMessage: 'chore(design-tokens): sync {brand} tokens from Figma',
  pullRequestTitle: 'chore(design-tokens): sync {brand} tokens from Figma',
} as const satisfies DefaultGitTemplates;
