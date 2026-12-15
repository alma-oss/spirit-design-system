import { Flex, ScrollView, UNSTABLE_Table } from '@alma-oss/spirit-web-react';
import type { ReactNode } from 'react';
import { hasTokenSample, tokenValueColumns, tokenValueLabels } from '../model/format';
import { THEME_KEYS, type Token, TYPOGRAPHY_BREAKPOINTS } from '../model/types';
import TokenSample from './TokenSample';
import './TokenTable.scss';

const Code = ({ children }: { children: ReactNode }) => (
  <span className="typography-code-small-regular">{children}</span>
);

const SampleWithValue = ({ sample, value }: { sample: ReactNode; value: string }) => (
  <Flex alignmentY="center" spacing="space-500">
    {sample}
    <Code>{value}</Code>
  </Flex>
);

const headerCells = (token: Token): string[] => [
  'Token',
  ...(token.kind === 'typography' ? ['Sample'] : []),
  ...tokenValueColumns(token),
];

const ValueCells = ({ token }: { token: Token }) => {
  const labels = tokenValueLabels(token);

  switch (token.kind) {
    case 'theme':
      return (
        <>
          {THEME_KEYS.map((theme, index) => (
            <td key={theme}>
              <SampleWithValue
                sample={<TokenSample token={token} color={token.values[theme]} />}
                value={labels[index] ?? ''}
              />
            </td>
          ))}
        </>
      );
    case 'typography':
      return (
        <>
          <td>
            <TokenSample token={token} />
          </td>
          {TYPOGRAPHY_BREAKPOINTS.map((breakpoint, index) => (
            <td key={breakpoint}>
              <Code>{labels[index]}</Code>
            </td>
          ))}
        </>
      );
    default: {
      const [label = ''] = labels;

      return (
        <td>
          {hasTokenSample(token) ? (
            <SampleWithValue sample={<TokenSample token={token} />} value={label} />
          ) : (
            <Code>{label}</Code>
          )}
        </td>
      );
    }
  }
};

// Column widths, so tables of the same kind line up on a page instead of sizing their columns by content.
// Typography tables keep content-sized columns: their values are too long for a fixed share.
const ColumnWidths = ({ token }: { token: Token }) => {
  if (token.kind === 'typography') {
    return null;
  }

  return (
    <colgroup>
      <col className="TokenTable__name" />
      {token.kind === 'theme' && THEME_KEYS.map((theme) => <col key={theme} className="TokenTable__themeValue" />)}
    </colgroup>
  );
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
          <ColumnWidths token={first} />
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

export default TokenTable;
