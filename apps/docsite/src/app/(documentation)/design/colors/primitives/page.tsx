import { Section } from '@alma-oss/spirit-web-react';
import { fetchColorPalette } from '@local/domains/design/features/color-palette/repositories/colorPaletteRepository';
import ColorCard from '@local/domains/design/features/color-palette/ui/ColorCard';
import ColorCardList from '@local/domains/design/features/color-palette/ui/ColorCardList';
import ColorPaletteCover from '@local/domains/design/features/color-palette/ui/ColorPaletteCover';
import DesignSidebar from '@local/domains/design/ui/DesignSidebar';
import { routes } from '@local/domains/routing/routes';
import { PageHero } from '@local/ui/PageHero';
import { PageShell, TableOfContents } from '@local/ui/PageShell';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Primitives',
};

const ColorPalettePage = async () => {
  const { title, description, coverColors, cards } = await fetchColorPalette();

  return (
    <div>
      <Section paddingTop="space-900" hasContainer={false}>
        <PageHero
          title={title}
          description={description}
          breadcrumbs={[
            { name: 'Design', href: routes.design },
            { name: title, href: routes.designPages.primitives },
          ]}
          cover={<ColorPaletteCover colors={coverColors} />}
        />
      </Section>
      <PageShell
        sidebar={<DesignSidebar currentPath={routes.designPages.primitives} />}
        aside={<TableOfContents contentSelector=".PageShell__content" />}
      >
        <ColorCardList>
          {cards.map((card) => (
            <ColorCard key={card.id ?? card.title} {...card} />
          ))}
        </ColorCardList>
      </PageShell>
    </div>
  );
};

export default ColorPalettePage;
