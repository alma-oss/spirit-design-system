import { Heading, Stack, Text } from '@alma-oss/spirit-web-react';
import { type ColorShade } from '../parseColorPalette';
import ColorRow from './ColorRow';
import './ColorCard.scss';

export interface ColorCardGroup {
  /** Subheading of the group. A card with a single group does not need one. */
  title?: string;
  id?: string;
  colors: ColorShade[];
  /** Prefix of every row name, e.g. `Purple` gives `Purple-100`. */
  namePrefix?: string;
}

interface ColorCardProps {
  title: string;
  description?: string;
  groups: ColorCardGroup[];
  id?: string;
}

// A list of colors under a heading: a sample, a name, and the value in every row.
// The values of one card share a column as wide as the widest of them.
const ColorCard = ({ title, description = '', groups, id = undefined }: ColorCardProps) => (
  <div id={id} className="ColorCard">
    <Stack spacing="space-900">
      <Stack spacing="space-400">
        <Heading elementType="h2" size="small">
          {title}
        </Heading>
        {description && (
          <Text elementType="p" textColor="secondary">
            {description}
          </Text>
        )}
      </Stack>
      <div className="ColorCard__groups">
        {groups.map(({ title: groupTitle, id: groupId, colors, namePrefix = '' }) => (
          <div key={groupTitle ?? title} className="ColorCard__group">
            {groupTitle && (
              <div className="ColorCard__groupTitle">
                <Heading id={groupId} elementType="h3" size="xsmall">
                  {groupTitle}
                </Heading>
              </div>
            )}
            <ul className="ColorCard__list">
              {colors.map(({ shade, value }) => (
                <ColorRow key={shade} name={namePrefix ? `${namePrefix}-${shade}` : shade} value={value} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Stack>
  </div>
);

export default ColorCard;
