import { Flex, Heading, ScrollView, type SpiritHeadingProps, UNSTABLE_Table } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import type { CSSProperties, ReactNode } from 'react';
import { formatColorValue, formatTypographyStyle, typographyStylesByBreakpoint } from '../model/format';
import { TOKEN_TAGS, type TokenTagName } from '../model/tokenTags';
import { type SingleValueCategory, THEME_KEYS, THEME_LABELS, type Token, TYPOGRAPHY_BREAKPOINTS } from '../model/types';
import './TokenTag.scss';

/** Single-value categories with a visual sample. Breakpoints, containers, grids, and device scalars have none. */
const SAMPLE_CATEGORIES: ReadonlySet<SingleValueCategory> = new Set([
  'palette',
  'spacing',
  'radius',
  'border',
  'shadow',
  'gradient',
]);

/**
 * Whether a token has a visual sample.
 *
 * @param token Token
 */
const hasTokenSample = (token: Token): boolean => token.kind !== 'single' || SAMPLE_CATEGORIES.has(token.category);

interface TokenSampleProps {
  token: Token;
  /** Theme color value to show. Theme color tokens have one sample per theme. */
  color?: string;
}

// The value is data, so it reaches the stylesheet as a custom property.
const TokenSample = ({ token, color = undefined }: TokenSampleProps) => {
  if (token.kind === 'theme' || (token.kind === 'single' && token.category === 'palette')) {
    const value = token.kind === 'theme' ? (color ?? token.values.lightDefault) : token.cssValue;

    return (
      <span
        className={classNames('TokenSample TokenSample--color', {
          'TokenSample--transparent': formatColorValue(value).hasOpacity,
        })}
        style={{ '--token-sample-value': value } as CSSProperties}
        aria-hidden="true"
      />
    );
  }

  if (token.kind === 'typography') {
    const { desktop } = typographyStylesByBreakpoint(token);

    return (
      <span
        className="TokenSample TokenSample--typography"
        style={
          {
            '--token-sample-font-family': desktop.fontFamily,
            '--token-sample-font-size': desktop.fontSize,
            '--token-sample-font-style': desktop.fontStyle,
            '--token-sample-font-weight': desktop.fontWeight,
            '--token-sample-line-height': desktop.lineHeight,
          } as CSSProperties
        }
        aria-hidden="true"
      >
        Ag
      </span>
    );
  }

  if (!SAMPLE_CATEGORIES.has(token.category)) {
    return null;
  }

  return (
    <span
      className={`TokenSample TokenSample--${token.category}`}
      style={{ '--token-sample-value': token.cssValue } as CSSProperties}
      aria-hidden="true"
    />
  );
};

const capitalize = (value: string) => `${value.charAt(0).toUpperCase()}${value.slice(1)}`;

const Code = ({ children }: { children: ReactNode }) => (
  <span className="typography-code-small-regular">{children}</span>
);

const SampleWithValue = ({ sample, value }: { sample: ReactNode; value: string }) => (
  <Flex alignmentY="center" spacing="space-500">
    {sample}
    <Code>{value}</Code>
  </Flex>
);

const headerCells = (token: Token): string[] => {
  switch (token.kind) {
    case 'theme':
      return ['Token', ...THEME_KEYS.map((theme) => THEME_LABELS[theme])];
    case 'typography':
      return ['Token', 'Sample', ...TYPOGRAPHY_BREAKPOINTS.map(capitalize)];
    default:
      return ['Token', 'Value'];
  }
};

const ValueCells = ({ token }: { token: Token }) => {
  switch (token.kind) {
    case 'theme':
      return (
        <>
          {THEME_KEYS.map((theme) => (
            <td key={theme}>
              <SampleWithValue
                sample={<TokenSample token={token} color={token.values[theme]} />}
                value={formatColorValue(token.values[theme]).label}
              />
            </td>
          ))}
        </>
      );
    case 'typography': {
      const styles = typographyStylesByBreakpoint(token);

      return (
        <>
          <td>
            <TokenSample token={token} />
          </td>
          {TYPOGRAPHY_BREAKPOINTS.map((breakpoint) => (
            <td key={breakpoint}>
              <Code>{formatTypographyStyle(styles[breakpoint])}</Code>
            </td>
          ))}
        </>
      );
    }
    default:
      return (
        <td>
          {hasTokenSample(token) ? (
            <SampleWithValue
              sample={<TokenSample token={token} />}
              value={token.category === 'palette' ? formatColorValue(token.value).label : token.value}
            />
          ) : (
            <Code>{token.value}</Code>
          )}
        </td>
      );
  }
};

interface TokenTableProps {
  /** Tokens of one kind. The first token decides the columns. */
  tokens: Token[];
}

const TokenTable = ({ tokens }: TokenTableProps) => {
  const [first] = tokens;

  if (!first) {
    return null;
  }

  return (
    <div className="d-grid mb-1200">
      <ScrollView direction="horizontal" isScrollbarDisabled>
        <UNSTABLE_Table>
          <thead>
            <tr>
              {headerCells(first).map((cell) => (
                <th key={cell}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tokens.map((token) => (
              <tr key={token.name}>
                <td>
                  <span className="typography-code-small-regular text-wrap-nowrap">{token.name}</span>
                </td>
                <ValueCells token={token} />
              </tr>
            ))}
          </tbody>
        </UNSTABLE_Table>
      </ScrollView>
    </div>
  );
};

interface TokenTagProps {
  name: TokenTagName;
  /** Token group, for example the theme color group of `ThemeColorTokens`. */
  group?: string;
  /** Heading scale of the surrounding page, so section titles match its markdown headings. */
  headingProps: Pick<SpiritHeadingProps, 'size' | 'marginTop' | 'marginBottom' | 'fontWeight'>;
}

const TokenTag = ({ name, group = undefined, headingProps }: TokenTagProps) => (
  <>
    {TOKEN_TAGS[name]({ group }).map((section) => (
      <div key={section.id}>
        {section.title && (
          <Heading elementType="h3" {...headingProps}>
            {section.title}
          </Heading>
        )}
        <TokenTable tokens={section.tokens} />
      </div>
    ))}
  </>
);

export default TokenTag;
