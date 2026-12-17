import { routes } from '@local/domains/routing/routes';
import { PageIntro, PageShell, TableOfContents } from '@local/ui/PageShell';
import DesignSidebar from '../../ui/DesignSidebar';
import ThemeTokenGroupList from './ThemeTokenGroupList';
import { getThemeTokenGroups } from './themeTokenGroups';
import { fetchThemeTokens, THEMES } from './themeTokensRepository';

const COLORS_ROUTE = `${routes.design}/colors`;
const THEME_TOKENS_ROUTE = `${COLORS_ROUTE}/theme-tokens`;
const TITLE = 'Theme Tokens';
// A draft, like the descriptions of the groups.
const DESCRIPTION =
  'Theme tokens give colors a purpose. Every token has a value in each theme, so a component that uses tokens changes its look with the theme.';

// All color tokens of the token package in groups, with a sample and a value in the chosen theme.
const ThemeTokensPage = () => {
  const themes = THEMES.map(({ label, sampleBackdrop }) => ({ label, sampleBackdrop }));

  return (
    <PageShell
      sidebar={<DesignSidebar currentPath={THEME_TOKENS_ROUTE} />}
      aside={<TableOfContents contentSelector=".PageShell__content" headingsSelector="h2" />}
    >
      <PageIntro
        title={TITLE}
        description={DESCRIPTION}
        breadcrumbs={[
          { name: 'Design', href: routes.design },
          { name: 'Colors', href: COLORS_ROUTE },
          { name: TITLE, href: THEME_TOKENS_ROUTE },
        ]}
      />
      <ThemeTokenGroupList groups={getThemeTokenGroups(fetchThemeTokens())} themes={themes} />
    </PageShell>
  );
};

export default ThemeTokensPage;
