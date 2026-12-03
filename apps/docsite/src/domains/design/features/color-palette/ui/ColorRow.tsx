import classNames from 'classnames';
import { type CSSProperties } from 'react';
import { formatColorValue } from '../utils/formatColorValue';

interface ColorRowProps {
  name: string;
  /** Any CSS color. It is shown formatted for reading. */
  value: string;
}

// One color of a card: a sample, a name, and the value.
const ColorRow = ({ name, value }: ColorRowProps) => {
  const { label, hasOpacity } = formatColorValue(value);

  return (
    <li className="ColorCard__row">
      <span
        className={classNames('ColorCard__sample', { 'ColorCard__sample--transparent': hasOpacity })}
        style={{ '--color-card-sample': value } as CSSProperties}
      />
      <span className="ColorCard__name typography-code-small-regular">{name}</span>
      <span className="ColorCard__value typography-code-small-regular text-secondary">{label}</span>
    </li>
  );
};

export default ColorRow;
