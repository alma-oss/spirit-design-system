import classNames from 'classnames';
import type { CSSProperties } from 'react';
import { formatColorValue, hasTokenSample, typographyStylesByBreakpoint } from '../model/format';
import type { Token } from '../model/types';
import './TokenSample.scss';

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

  if (!hasTokenSample(token)) {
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

export default TokenSample;
