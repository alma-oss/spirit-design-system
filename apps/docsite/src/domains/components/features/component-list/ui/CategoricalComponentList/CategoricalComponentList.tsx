import { Heading, Text } from '@alma-oss/spirit-web-react';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components/ui/ComponentsBand';
import React from 'react';
import { ComponentCard } from '../../../component-card';
import type { ComponentCatalogEntry, ComponentCategories } from '../../../component-catalog';
import { groupComponentsByCategory } from '../../utils/groupComponentsByCategory';
import { ComponentGrid } from '../ComponentGrid';
import './CategoricalComponentList.scss';

interface CategoricalComponentListProps {
  catalog: ComponentCatalogEntry[];
  categories: ComponentCategories;
}

// The categories are spaced and divided like the sections of the Design landing page.
const CategoricalComponentList = ({ catalog, categories }: CategoricalComponentListProps) => {
  const groups = groupComponentsByCategory(catalog, categories);

  return (
    <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.GRID}>
      <div className="CategoricalComponentList">
        {groups.map(({ category, description, components }) => (
          <section key={category} className="CategoricalComponentList__category" aria-label={category}>
            <div className="CategoricalComponentList__header">
              <Heading elementType="h2" size="large" fontWeight="semibold" marginBottom="space-700">
                {category}
              </Heading>
              <Text elementType="p" size="xlarge" textColor="secondary" marginBottom="space-0">
                {description}
              </Text>
            </div>
            <ComponentGrid>
              {components.map((entry) => (
                <ComponentCard key={entry.name} entry={entry} />
              ))}
            </ComponentGrid>
          </section>
        ))}
      </div>
    </ComponentsBand>
  );
};

export default CategoricalComponentList;
