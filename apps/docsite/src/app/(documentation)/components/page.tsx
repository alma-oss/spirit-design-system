import {
  COMPONENTS_BAND_VARIANTS,
  ComponentList,
  ComponentListSkeleton,
  ComponentsBand,
  ComponentsPageHeader,
} from '@local/domains/components';
import { fetchComponentsCatalog } from '@local/domains/components/features/component-catalog/repositories/componentsCatalogRepository';
import { fetchComponentCategories } from '@local/domains/components/repositories/componentCategoriesRepository';
import { listSpecComponentNames } from '@local/domains/components/repositories/componentSpecsRepository';
import React, { Suspense } from 'react';

const ComponentsPage = () => {
  const components = listSpecComponentNames();
  const catalog = fetchComponentsCatalog(components);
  const categories = fetchComponentCategories(components);

  // The query-state hooks (nuqs) read search params, so this page needs its own Suspense boundary.
  // It is kept here instead of in AppProvider, so that notFound() in nested layouts can still set the 404 status.
  return (
    <Suspense fallback={null}>
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.HEADER}>
        <ComponentsPageHeader />
      </ComponentsBand>
      <Suspense fallback={<ComponentListSkeleton />}>
        <ComponentList catalog={catalog} categories={categories} />
      </Suspense>
    </Suspense>
  );
};

export default ComponentsPage;
