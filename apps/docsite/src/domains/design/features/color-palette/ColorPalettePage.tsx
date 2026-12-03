import { Section } from '@alma-oss/spirit-web-react';
import { routes } from '@local/domains/routing/routes';
import { PageHero } from '@local/ui/PageHero';
import { PageShell, TableOfContents } from '@local/ui/PageShell';
import { fetchColorPalette } from './colorPaletteRepository';
import { type ColorScale, getBaseColors, toSlug } from './parseColorPalette';
import ColorCard, { type ColorCardGroup } from './ui/ColorCard';
import ColorCardList from './ui/ColorCardList';
import ColorPaletteCover from './ui/ColorPaletteCover';

const COLOR_PALETTE_ROUTE = `${routes.design}/color-palette`;

// The order of the circles in the cover art. Colors that the palette does not have are left out.
const COVER_COLORS = ['Orange', 'Red', 'Yellow', 'Blue', 'Green', 'Cloudy', 'Purple', 'Magenta'];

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

// A solid scale is a card of its own. The scales of one group (Alpha) share a card and are its subgroups.
const toColorCards = (scales: ColorScale[]): ColorCardData[] =>
  scales.reduce<ColorCardData[]>((cards, { name, slug, group, shades }) => {
    const groupCard = group && cards.find(({ title }) => title === group.name);

    if (groupCard) {
      groupCard.groups.push({ title: name, id: slug, colors: shades, namePrefix: name });

      return cards;
    }

    return [
      ...cards,
      group
        ? {
            id: toSlug(group.name),
            title: group.name,
            description: group.description,
            groups: [{ title: name, id: slug, colors: shades, namePrefix: name }],
          }
        : {
            id: slug,
            title: name,
            description: COLOR_DESCRIPTIONS[name],
            groups: [{ colors: shades, namePrefix: name }],
          },
    ];
  }, []);

const ColorPalettePage = async () => {
  const palette = await fetchColorPalette();
  const baseColors = getBaseColors(palette);
  const [description = '', baseDescription = ''] = palette.intro;
  const cards = toColorCards(palette.scales);
  const coverColors = COVER_COLORS.flatMap((name) => baseColors.find(({ shade }) => shade === name)?.value ?? []);

  return (
    <div>
      <Section paddingTop="space-900" hasContainer={false}>
        <PageHero
          title={palette.title}
          description={description}
          breadcrumbs={[
            { name: 'Design', href: routes.design },
            { name: palette.title, href: COLOR_PALETTE_ROUTE },
          ]}
          cover={<ColorPaletteCover colors={coverColors} />}
        />
      </Section>
      <PageShell aside={<TableOfContents contentSelector=".PageShell__content" />}>
        <ColorCardList>
          <ColorCard title={palette.title} description={baseDescription} groups={[{ colors: baseColors }]} />
          {cards.map((card) => (
            <ColorCard key={card.id} {...card} />
          ))}
        </ColorCardList>
      </PageShell>
    </div>
  );
};

export default ColorPalettePage;
