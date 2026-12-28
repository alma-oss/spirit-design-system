/** A piece of a platform tooltip: plain text, or a link when it has an `href`. */
export interface PlatformTooltipPart {
  text: string;
  href?: string;
}

// The target is matched loosely, so that the loader can reject a wrong one instead of showing it as text.
const LINK_PATTERN = /\[([^[\]]*)\]\(([^)]*)\)/g;

/**
 * Split a platform tooltip into text and inline Markdown links. No other Markdown is read, it stays as written.
 *
 * @param tooltip Tooltip text of the component spec
 */
export const parsePlatformTooltip = (tooltip: string): PlatformTooltipPart[] => {
  const parts: PlatformTooltipPart[] = [];
  let end = 0;

  Array.from(tooltip.matchAll(LINK_PATTERN)).forEach((match) => {
    const [source, text = '', href = ''] = match;

    if (match.index > end) {
      parts.push({ text: tooltip.slice(end, match.index) });
    }

    parts.push({ text, href });
    end = match.index + source.length;
  });

  if (end < tooltip.length) {
    parts.push({ text: tooltip.slice(end) });
  }

  return parts;
};

export const isSitePath = (href: string): boolean => /^\/(?![/\\])\S*$/.test(href);

/**
 * True for a site path with a single leading slash, or an absolute https URL.
 *
 * @param href Link target
 */
export const isPlatformTooltipHref = (href: string): boolean =>
  isSitePath(href) || (/^https:\/\/\S+$/.test(href) && URL.canParse(href));
