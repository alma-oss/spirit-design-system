import classNames from 'classnames';
import { type CSSProperties } from 'react';
import { formatColorValue } from '../formatColorValue';

export interface ColorRowData {
  name: string;
  /** CSS colors of the row, one per value column of the card. */
  values: string[];
}

interface ColorRowProps extends ColorRowData {
  /** Names of the value columns. They label the values where the column headers are not shown. */
  valueLabels?: string[];
}

// One row of a color card. A card with one value per row has the sample first, then the name and the value.
// A card with more value columns has the name first, and every value has its own sample next to it.
const ColorRow = ({ name, values, valueLabels = [] }: ColorRowProps) => {
  const colors = values.map((value) => ({ value, ...formatColorValue(value) }));
  const hasValueColumns = valueLabels.length > 0;

  const renderSample = ({ value, hasOpacity }: (typeof colors)[number]) => (
    <span
      className={classNames('ColorCard__sample', { 'ColorCard__sample--transparent': hasOpacity })}
      style={{ '--color-card-sample': value } as CSSProperties}
    />
  );

  if (hasValueColumns) {
    return (
      <li className="ColorCard__row ColorCard__row--valueColumns">
        <span className="ColorCard__name typography-code-small-regular">{name}</span>
        {colors.map((color, index) => (
          // eslint-disable-next-line react/no-array-index-key -- the columns of a row are static
          <span key={index} className="ColorCard__pair">
            {renderSample(color)}
            <span className="ColorCard__value typography-code-small-regular text-secondary">
              {valueLabels[index] && <span className="ColorCard__valueLabel">{valueLabels[index]}: </span>}
              {color.label}
            </span>
          </span>
        ))}
      </li>
    );
  }

  return (
    <li className="ColorCard__row">
      <span className="ColorCard__samples">{colors[0] && renderSample(colors[0])}</span>
      <span className="ColorCard__text">
        <span className="ColorCard__name typography-code-small-regular">{name}</span>
        {colors.map(({ label }, index) => (
          // eslint-disable-next-line react/no-array-index-key -- the columns of a row are static
          <span key={index} className="ColorCard__value typography-code-small-regular text-secondary">
            {label}
          </span>
        ))}
      </span>
    </li>
  );
};

export default ColorRow;
