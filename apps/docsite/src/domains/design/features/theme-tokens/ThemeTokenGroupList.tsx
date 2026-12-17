'use client';

import { SegmentedControl, SegmentedControlItem } from '@alma-oss/spirit-web-react';
import { useState } from 'react';
import ColorCard from '../../ui/ColorCard';
import ColorCardList from '../../ui/ColorCardList';
import { type ThemeTokenGroup } from './themeTokenGroups';
import './ThemeTokenGroupList.scss';

export interface ThemeOption {
  label: string;
  /** The surface of the theme, shown behind the samples of its transparent colors. */
  sampleBackdrop?: string;
}

interface ThemeTokenGroupListProps {
  groups: ThemeTokenGroup[];
  /** The themes in the order of the values of the tokens. */
  themes: ThemeOption[];
}

// The groups of theme tokens with the values of one theme at a time. The theme switch stays in view
// while scrolling, and the heading of the group in view stays next to it.
const ThemeTokenGroupList = ({ groups, themes }: ThemeTokenGroupListProps) => {
  const [selectedTheme, setSelectedTheme] = useState(themes[0]?.label ?? '');
  const themeIndex = Math.max(
    0,
    themes.findIndex(({ label }) => label === selectedTheme),
  );

  return (
    <div className="ThemeTokenGroupList">
      <div className="ThemeTokenGroupList__switch">
        <SegmentedControl
          name="theme"
          label="Theme"
          variant="fill"
          selectedValue={selectedTheme}
          setSelectedValue={(value) => setSelectedTheme(String(value))}
          onSelectionChange={() => {}}
        >
          {themes.map(({ label }) => (
            <SegmentedControlItem key={label} id={`theme-${label.toLowerCase().replace(/\s+/gu, '-')}`} value={label}>
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <ColorCardList>
        {groups.map(({ id, title, description, sections }) => (
          <ColorCard
            key={id}
            id={id}
            title={title}
            description={description}
            sampleBackdrop={themes[themeIndex]?.sampleBackdrop}
            groups={sections.map((section) => ({
              ...(section.id ? { id: section.id, title: section.title } : {}),
              rows: section.tokens.map(({ name, values }) => ({ name, values: [values[themeIndex] ?? ''] })),
            }))}
          />
        ))}
      </ColorCardList>
    </div>
  );
};

export default ThemeTokenGroupList;
