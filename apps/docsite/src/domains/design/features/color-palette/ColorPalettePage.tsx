import { routes } from '@local/domains/routing/routes';
import { PageIntro, PageShell, TableOfContents } from '@local/ui/PageShell';
import ColorCard, { type ColorCardGroup } from '../../ui/ColorCard';
import ColorCardList from '../../ui/ColorCardList';
import DesignSidebar from '../../ui/DesignSidebar';
import { fetchColorPalette } from './colorPaletteRepository';
import { type ColorScale, type ColorShade, getBaseColors, toSlug } from './parseColorPalette';

const COLORS_ROUTE = `${routes.design}/colors`;
const COLOR_PALETTE_ROUTE = `${COLORS_ROUTE}/primitives`;

// Placeholder texts until the palette Page describes its colors itself.
const COLOR_DESCRIPTIONS: Record<string, string> = {
  Cloudy: 'Neutral color for backgrounds, borders, and text.',
  Purple: 'Brand color for primary actions and selected states.',
  Green: 'Suitable for success messages and positive actions.',
  Orange: 'Suitable for warnings and things that need attention.',
  Blue: 'Suitable for informative messages and links.',
  Red: 'Suitable for essential, critical, and destructive actions.',
  Yellow: 'Suitable for highlights and promoted content.',
};

interface ColorCardData {
  id: string;
  title: string;
  description?: string;
  groups: ColorCardGroup[];
}

const toRows = (shades: ColorShade[], namePrefix = '') =>
  shades.map(({ shade, value }) => ({ name: namePrefix ? `${namePrefix}-${shade}` : shade, values: [value] }));

// A solid scale is a card of its own. The scales of one group (Alpha) share a card and are its subgroups.
const toColorCards = (scales: ColorScale[]): ColorCardData[] =>
  scales.reduce<ColorCardData[]>((cards, { name, slug, group, shades }) => {
    const groupCard = group && cards.find(({ title }) => title === group.name);

    if (groupCard) {
      groupCard.groups.push({ title: name, id: slug, rows: toRows(shades, name) });

      return cards;
    }

    return [
      ...cards,
      group
        ? {
            id: toSlug(group.name),
            title: group.name,
            description: group.description,
            groups: [{ title: name, id: slug, rows: toRows(shades, name) }],
          }
        : {
            id: slug,
            title: name,
            description: COLOR_DESCRIPTIONS[name],
            groups: [{ rows: toRows(shades, name) }],
          },
    ];
  }, []);

const ColorPalettePage = async () => {
  const palette = await fetchColorPalette();
  const baseColors = getBaseColors(palette);
  const [description = '', baseDescription = ''] = palette.intro;
  const cards = toColorCards(palette.scales);

  return (
    <PageShell
      sidebar={<DesignSidebar currentPath={COLOR_PALETTE_ROUTE} />}
      aside={<TableOfContents contentSelector=".PageShell__content" />}
    >
      <PageIntro
        title={palette.title}
        description={description}
        breadcrumbs={[
          { name: 'Design', href: routes.design },
          { name: 'Colors', href: COLORS_ROUTE },
          { name: palette.title, href: COLOR_PALETTE_ROUTE },
        ]}
      />
      <ColorCardList>
        <ColorCard title={palette.title} description={baseDescription} groups={[{ rows: toRows(baseColors) }]} />
        {cards.map((card) => (
          <ColorCard key={card.id} {...card} />
        ))}
      </ColorCardList>
    </PageShell>
  );
};

export default ColorPalettePage;
