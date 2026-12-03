'use client';

import { Icon, VisuallyHidden } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import { type CSSProperties, useEffect, useState } from 'react';
import { formatColorValue } from '../utils/formatColorValue';

interface ColorRowProps {
  name: string;
  /** Any CSS color. It is shown formatted for reading, and its hex form is copied to the clipboard on click. */
  value: string;
}

const COPIED_STATE_DURATION = 2000;

// One color of a card: a sample, a name, and the value. The whole row is a button that copies the value.
const ColorRow = ({ name, value }: ColorRowProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const { label, copyValue: clipboardValue, hasOpacity } = formatColorValue(value);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setIsCopied(false), COPIED_STATE_DURATION);

    return () => window.clearTimeout(timeout);
  }, [isCopied]);

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(clipboardValue);
      setIsCopied(true);
    } catch {
      // A denied clipboard write must not report success.
      setIsCopied(false);
    }
  };

  return (
    <li className="ColorCard__row">
      <button type="button" className="ColorCard__item" onClick={copyValue}>
        <span
          className={classNames('ColorCard__sample', { 'ColorCard__sample--transparent': hasOpacity })}
          style={{ '--color-card-sample': value } as CSSProperties}
        />
        <span className="ColorCard__name typography-code-small-regular">{name}</span>
        <span className="ColorCard__value typography-code-small-regular text-secondary">{label}</span>
        <span className="ColorCard__copy">
          {/* Spirit has no copy icon yet, so the placeholder stands in as in the page actions. */}
          <Icon name={isCopied ? 'check-plain' : 'placeholder'} boxSize={20} />
          <VisuallyHidden>Copy value</VisuallyHidden>
        </span>
        <VisuallyHidden aria-live="polite">{isCopied ? 'Copied to clipboard' : ''}</VisuallyHidden>
      </button>
    </li>
  );
};

export default ColorRow;
