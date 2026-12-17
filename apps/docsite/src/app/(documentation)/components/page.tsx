import {
  COMPONENTS_BAND_VARIANTS,
  ComponentList,
  ComponentListSkeleton,
  ComponentsBand,
  ComponentsPageHeader,
} from '@local/domains/components';
import { fetchComponentsCatalog } from '@local/domains/components/features/component-catalog/repositories/componentsCatalogRepository';
import { fetchComponentCategories } from '@local/domains/components/repositories/componentCategoriesRepository';
import { fetchAllComponents } from '@local/domains/components/repositories/componentsRepository';
import { componentsCta } from '@local/domains/homepage/content';
import Cta from '@local/domains/homepage/Cta';
import { Footer } from '@local/domains/homepage/Sections';
import React, { Suspense } from 'react';
import '@local/domains/homepage/Homepage.scss';

const ComponentsPage = () => {
  const components: string[] = fetchAllComponents();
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
      {/* The closing block and the footer of the homepage and of the Design page. Their wrapper hides the shared
          footer of the docsite. */}
      <div className="Homepage">
        <Cta content={componentsCta} />
        <Footer />
      </div>
    </Suspense>
  );
};

export default ComponentsPage;
