import { format, resolveConfig } from 'prettier';

/** Formats Markdown with the Prettier config of the repository, so the built file matches `make format-fix`. */
export const formatMarkdown = async (markdown: string, file: string): Promise<string> =>
  format(markdown, { ...(await resolveConfig(file)), filepath: file, parser: 'markdown' });
