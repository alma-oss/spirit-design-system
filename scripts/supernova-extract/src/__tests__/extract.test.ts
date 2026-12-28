import { urlToRelativeMarkdownPath } from '../buildOutputPath';
import { cleanPathSegment } from '../cleanSlug';
import { isExcludedCatalogPage, isExcludedComponentSubpage, isSkippedExtractUrl } from '../filterUrls';
import { extractMarkdownFromHtml } from '../htmlToMarkdown';
import { titleForCanonicalPage } from '../pageTitle';
import { supernovaPathToDocsitePath } from '../rewriteLinks';
import { transformExtractedMarkdown } from '../transformMarkdown';

describe('cleanPathSegment', () => {
  it('strips mixed-case Supernova ids', () => {
    expect(cleanPathSegment('overview-oxxMcy7u')).toBe('overview');
    expect(cleanPathSegment('what-is-spirit-PDPDSQC7')).toBe('what-is-spirit');
  });

  it('strips all-lowercase id suffixes such as nrqxpchy', () => {
    expect(cleanPathSegment('accessibility-nrqxpchy')).toBe('accessibility');
    expect(cleanPathSegment('accessibility-nrqxpchy-nrqxpchy')).toBe('accessibility');
  });

  it('keeps short lowercase words', () => {
    expect(cleanPathSegment('what-is-spirit')).toBe('what-is-spirit');
    expect(cleanPathSegment('scroll-control')).toBe('scroll-control');
  });
});

describe('urlToRelativeMarkdownPath', () => {
  it('should map component tabs to the component folder of the spec', () => {
    expect(urlToRelativeMarkdownPath(new URL('https://spirit.supernova-docs.io/latest/components/button/overview-oxxMcy7u'))).toEqual({
      relativePath: 'docs/components/button/overview.md',
      sourceSection: 'components',
    });
    expect(
      urlToRelativeMarkdownPath(
        new URL('https://spirit.supernova-docs.io/latest/components/unstable-combobox/design-iZBfrVzQ'),
      ),
    ).toEqual({
      relativePath: 'docs/components/combobox/design.md',
      sourceSection: 'components',
    });
  });

  it('writes Folder Landings as index.md', () => {
    expect(urlToRelativeMarkdownPath(new URL('https://spirit.supernova-docs.io/latest/design/intro-gefOL1Xb')).relativePath).toBe(
      'docs/design/index.md',
    );
    expect(
      urlToRelativeMarkdownPath(new URL('https://spirit.supernova-docs.io/latest/design/global-tokens/spacing/overview-bGc59YZU'))
        .relativePath,
    ).toBe('docs/design/global-tokens/spacing/index.md');
    expect(
      urlToRelativeMarkdownPath(new URL('https://spirit.supernova-docs.io/latest/introduction/spirit-design-system-tGrwryFa'))
        .relativePath,
    ).toBe('docs/introduction/index.md');
    expect(
      urlToRelativeMarkdownPath(new URL('https://spirit.supernova-docs.io/latest/migrations/migrations-abcDEF12')).relativePath,
    ).toBe('docs/migrations/index.md');
  });
});

describe('isSkippedExtractUrl', () => {
  it('skips component implementation tabs', () => {
    expect(isExcludedComponentSubpage(new URL('https://spirit.supernova-docs.io/latest/components/button/html-5rGayGNG'))).toBe(
      true,
    );
    expect(isExcludedComponentSubpage(new URL('https://spirit.supernova-docs.io/latest/components/button/react-nOaPrtDf'))).toBe(
      true,
    );
  });

  it('should skip the component Figma tab', () => {
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/components/button/figma-AbCdEf12'))).toBe(true);
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/components/button/figma'))).toBe(true);
  });

  it('skips the all-components catalog', () => {
    expect(isExcludedCatalogPage(new URL('https://spirit.supernova-docs.io/latest/components/all-components-AbCdEf12'))).toBe(
      true,
    );
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/components/all-components-AbCdEf12'))).toBe(
      true,
    );
  });

  it('skips migrations and releases that already live in the repo', () => {
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/migrations/web-react/migration-to-v5-abcDEF12'))).toBe(
      true,
    );
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/releases/web-react-abcDEF12'))).toBe(true);
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/migrations/codemods-abcDEF12'))).toBe(true);
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/releases/releases-abcDEF12'))).toBe(true);
    expect(isSkippedExtractUrl(new URL('https://spirit.supernova-docs.io/latest/migrations/migrations-abcDEF12'))).toBe(
      false,
    );
  });
});

describe('supernovaPathToDocsitePath', () => {
  it('maps component overview to the Guidelines URL', () => {
    expect(supernovaPathToDocsitePath('/latest/components/button/overview-oxxMcy7u')).toBe('/components/button');
  });

  it('maps html and web tabs to /web', () => {
    expect(supernovaPathToDocsitePath('/latest/components/button/html-5rGayGNG')).toBe('/components/button/web');
    expect(supernovaPathToDocsitePath('/latest/components/button/web-abcDEF12')).toBe('/components/button/web');
  });

  it('drops overview from Folder Landings', () => {
    expect(supernovaPathToDocsitePath('/latest/design/global-tokens/spacing/overview-bGc59YZU')).toBe(
      '/design/global-tokens/spacing',
    );
  });

  it('maps the all-components catalog to the generated /components index', () => {
    expect(supernovaPathToDocsitePath('/latest/components/all-components-AbCdEf12')).toBe('/components');
  });
});

describe('transformExtractedMarkdown', () => {
  it('strips Turndown tab lists and on-this-page TOC, restores iframes, and rewrites links', () => {
    const input = `*   [Overview](/latest/components/button/overview-oxxMcy7u)
*   [Design](/latest/components/button/design-iZBfrVzQ)
*   [HTML](/latest/components/button/html-5rGayGNG)

A Button sits in the [hierarchy](/latest/design/visual-hierarchy-qk8QUbhU).

Embedded content: [iframe](https://embed.figma.com/design/example?embed\\_host=supernova)

On this page

*   [Design Usage](#section-design-usage-07)
*   [Best Practices](#section-best-practices-13)
`;

    expect(transformExtractedMarkdown(input)).toBe(`A Button sits in the [hierarchy](/design/visual-hierarchy).

<iframe src="https://embed.figma.com/design/example?embed_host=supernova" title="Embedded content" />`);
  });

  it('should drop the component status block and keep the text after it', () => {
    const input = `#### Component Status

Figma

\\-

Status

Stable

HTML

Up to date

React

Up to date

Used in: [Text Area](/latest/components/text-area/overview-abcDEF12)

### Design Usage
`;

    expect(transformExtractedMarkdown(input)).toBe(`Used in: [Text Area](/components/text-area)

### Design Usage`);
  });

  it('should drop the longer component checklist and keep the text after it', () => {
    const input = [
      '#### Component checklist',
      'Is documented',
      'Figma Link',
      '[Open in Figma](https://www.figma.com/file/abc?node-id=1:2)',
      'Figma',
      'Up to date',
      'Status',
      'The component has a health status indicated',
      'Stable',
      'HTML',
      '\\-',
      'React',
      'Up to date',
      'Documentation link',
      '[Open page](/latest/components/icon-box/overview-abcDEF12)',
      '### Design Usage',
    ].join('\n\n');

    expect(transformExtractedMarkdown(input)).toBe('### Design Usage');
  });

  it('should drop a component status block that ends the page', () => {
    expect(transformExtractedMarkdown('Intro\n\n#### Component Status\n\nStatus\n\nStable\n\nReact\n\nUp to date')).toBe(
      'Intro',
    );
  });

  it('strips token Folder Landing tabs', () => {
    const input = `*   [Overview](/latest/design/global-tokens/spacing/overview-bGc59YZU)
*   [Customisation](/latest/design/global-tokens/spacing/customisation-abcDEF12)
*   [Spirit Tokens](/latest/design/global-tokens/spacing/spirit-tokens-abcDEF12)

| Name | value (px) |
| --- | --- |
`;

    expect(transformExtractedMarkdown(input)).toBe(`| Name | value (px) |
| --- | --- |`);
  });

  it('strips empty copy-link headings and empty on-this-page items', () => {
    const input = `Content

### [](#section--97 "Copy link to heading")

On this page

*   [](#section--97)
`;

    expect(transformExtractedMarkdown(input)).toBe('Content');
  });

  it('escapes HTML and MDX punctuation outside code fences and iframes', () => {
    const input = `Use <button> not {foo}.

<iframe src="https://embed.figma.com/design/example" title="Embedded content" />

\`\`\`tsx
<button />
{foo}
\`\`\`
`;

    expect(transformExtractedMarkdown(input)).toBe(`Use &lt;button> not \\{foo\\}.

<iframe src="https://embed.figma.com/design/example" title="Embedded content" />

\`\`\`tsx
<button />
{foo}
\`\`\``);
  });

  it('flattens multiline card links so MDX can parse them', () => {
    const input = `[

Theme Tokens

Themes and tokens for our components

](/latest/design/theme-tokens/themes-abcDEF12)[

Spacing

](/latest/design/global-tokens/spacing/overview-bGc59YZU)
`;

    expect(transformExtractedMarkdown(input)).toBe(`[Theme Tokens](/design/theme-tokens/themes) — Themes and tokens for our components

[Spacing](/design/global-tokens/spacing)`);
  });

  it('escapes iframe src attributes and drops non-http urls', () => {
    expect(
      transformExtractedMarkdown('Embedded content: [iframe](https://example.com/embed?a=1&b=2)'),
    ).toBe('<iframe src="https://example.com/embed?a=1&amp;b=2" title="Embedded content" />');
    expect(transformExtractedMarkdown('Embedded content: [iframe](javascript:alert)')).toBe('');
  });

  it('strips helper sibling tab lists', () => {
    const input = `*   [Animations](/latest/development/helpers/animations-abcDEF12)
*   [Links](/latest/development/helpers/links-abcDEF12)

Embedded content: [iframe](https://spirit-design-system.netlify.app/packages/web/src/scss/helpers/links/)
`;

    expect(transformExtractedMarkdown(input)).toBe(
      '<iframe src="https://spirit-design-system.netlify.app/packages/web/src/scss/helpers/links/" title="Embedded content" />',
    );
  });
});

describe('extractMarkdownFromHtml', () => {
  it('escapes pipes inside property table cells so rows keep the header columns', () => {
    const html = `<main><table class="data-table props-table">
      <thead><tr><th>Property</th><th>Values</th><th>Default</th></tr></thead>
      <tbody>
        <tr>
          <td><span class="props-table-name">Size <span>Variant</span></span></td>
          <td><span class="props-table-value">Medium | Small | Large</span></td>
          <td><span class="props-table-value">Small</span></td>
        </tr>
      </tbody>
    </table></main>`;

    const { markdown } = extractMarkdownFromHtml(html, 'https://spirit.supernova-docs.io/latest/components/text-field');

    expect(markdown.split('\n')).toEqual([
      '| Property | Values | Default |',
      '| --- | --- | --- |',
      '| Size Variant | Medium \\| Small \\| Large | Small |',
    ]);
  });
});

describe('titleForCanonicalPage', () => {
  it('uses the file slug when the extracted title is the parent folder', () => {
    expect(titleForCanonicalPage('docs/development/helpers/links.md', 'Helpers')).toBe('Links');
    expect(titleForCanonicalPage('docs/design/icons/library.md', 'Icons')).toBe('Library');
    expect(titleForCanonicalPage('docs/design/global-tokens/spacing/customisation.md', 'Spacing')).toBe('Customisation');
  });

  it('should keep component tab titles and Folder Landings', () => {
    expect(titleForCanonicalPage('docs/components/button/overview.md', 'Button')).toBe('Button');
    expect(titleForCanonicalPage('docs/design/global-tokens/spacing/index.md', 'Spacing')).toBe('Spacing');
    expect(titleForCanonicalPage('docs/development/utilities.md', 'Utilities')).toBe('Utilities');
  });
});
