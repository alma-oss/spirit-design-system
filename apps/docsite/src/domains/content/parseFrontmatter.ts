import { parse as parseYaml } from 'yaml';

export interface CanonicalFrontmatter {
  title: string;
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

export const parseCanonicalFrontmatter = (
  raw: string,
): { data: CanonicalFrontmatter; meta: Record<string, unknown>; body: string } => {
  const match = raw.match(FRONTMATTER);

  if (!match?.[1]) {
    return { data: { title: '' }, meta: {}, body: raw };
  }

  const parsed = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;

  return {
    data: { title: typeof parsed.title === 'string' ? parsed.title : '' },
    meta: parsed,
    body: match[2] ?? '',
  };
};
