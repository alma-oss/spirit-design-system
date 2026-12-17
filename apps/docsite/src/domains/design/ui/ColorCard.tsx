import { Heading, Stack, Text } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import { type CSSProperties } from 'react';
import ColorRow, { type ColorRowData } from './ColorRow';
import './ColorCard.scss';

export interface ColorCardGroup {
  /** Subheading of the group. A card with a single group does not need one. */
  title?: string;
  id?: string;
  rows: ColorRowData[];
}

export interface ColorCardProps {
  /** Heading of the card. A page that lists a single card under its own title does not need one. */
  title?: string;
  description?: string;
  groups: ColorCardGroup[];
  /** Names of the value columns, e.g. the themes. A card with one value per row does not need them. */
  valueLabels?: string[];
  /** A color behind the samples of transparent colors, in place of the checkerboard. */
  sampleBackdrop?: string;
  id?: string;
}

// A list of colors under a heading: samples, a name, and the values in every row.
// The values of one card share columns as wide as the widest of them.
const ColorCard = ({
  title = '',
  description = '',
  groups,
  valueLabels = [],
  sampleBackdrop = undefined,
  id = undefined,
}: ColorCardProps) => {
  const valuesCount = Math.max(1, valueLabels.length);

  return (
    <div id={id} className="ColorCard">
      {/* The heading is a child of the card itself, so a page can make it stick for the whole length of the card. */}
      {title && (
        <Heading
          elementType="h2"
          size="small"
          marginBottom={description ? 'space-400' : 'space-900'}
          UNSAFE_className="ColorCard__heading"
        >
          {title}
        </Heading>
      )}
      <Stack spacing="space-900">
        {description && (
          <Text elementType="p" textColor="secondary">
            {description}
          </Text>
        )}
        <div
          className={classNames('ColorCard__groups', {
            'ColorCard__groups--valueColumns': valueLabels.length > 0,
            'ColorCard__groups--backdrop': Boolean(sampleBackdrop),
          })}
          style={{ '--color-card-values': valuesCount, '--color-card-backdrop': sampleBackdrop } as CSSProperties}
        >
          {valueLabels.length > 0 && (
            <div className="ColorCard__header" aria-hidden="true">
              {valueLabels.map((label) => (
                <span key={label} className="ColorCard__headerLabel typography-code-small-regular text-secondary">
                  {label}
                </span>
              ))}
            </div>
          )}
          {groups.map(({ title: groupTitle, id: groupId, rows }) => (
            <div key={groupTitle ?? groupId ?? 'group'} className="ColorCard__group">
              {groupTitle && (
                <div className="ColorCard__groupTitle">
                  <Heading id={groupId} elementType="h3" size="xsmall">
                    {groupTitle}
                  </Heading>
                </div>
              )}
              <ul className="ColorCard__list">
                {rows.map((row) => (
                  <ColorRow key={row.name} {...row} valueLabels={valueLabels} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Stack>
    </div>
  );
};

export default ColorCard;
