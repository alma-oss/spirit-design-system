import { ScrollView } from '@alma-oss/spirit-web-react';
import { type ComponentSpecTabId } from '@local/domains/components/repositories/componentSpecsRepository';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components/ui/ComponentsBand';
import ComponentTabNavigationItems, { type TabItem } from '@local/domains/components/ui/ComponentTabNavigationItems';
import { routes, componentSegments } from '@local/domains/routing/routes';

interface ComponentTabNavigationProps {
  component: string;
  /** Tabs from the component spec, in display order. */
  tabs: ComponentSpecTabId[];
}

const TAB_ITEMS: Record<ComponentSpecTabId, (component: string) => TabItem> = {
  guidelines: (component) => ({
    href: routes.component(component),
    label: 'Guidelines',
    segment: componentSegments.guidelines,
  }),
  design: (component) => ({
    href: routes.componentTabs.design(component),
    label: 'Design',
    segment: componentSegments.design,
  }),
  accessibility: (component) => ({
    href: routes.componentTabs.accessibility(component),
    label: 'Accessibility',
    segment: componentSegments.accessibility,
  }),
  web: (component) => ({
    href: routes.componentTabs.web(component),
    label: 'Web',
    segment: componentSegments.web,
  }),
  react: (component) => ({
    href: routes.componentTabs.react(component),
    label: 'React',
    segment: componentSegments.react,
  }),
  'web-preview': (component) => ({
    href: routes.componentTabs.webPreview(component),
    label: <>Web&nbsp;(Preview)</>,
    segment: componentSegments.webPreview,
  }),
  'react-preview': (component) => ({
    href: routes.componentTabs.reactPreview(component),
    label: <>React&nbsp;(Preview)</>,
    segment: componentSegments.reactPreview,
  }),
};

const ComponentTabNavigation = ({ component, tabs }: ComponentTabNavigationProps) => (
  <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.TABS}>
    <div className="d-grid">
      <ScrollView direction="horizontal" isScrollbarDisabled>
        <ComponentTabNavigationItems items={tabs.map((id) => TAB_ITEMS[id](component))} />
      </ScrollView>
    </div>
  </ComponentsBand>
);

export default ComponentTabNavigation;
export { ComponentTabNavigation };
