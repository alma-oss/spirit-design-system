import { Breadcrumbs, BreadcrumbsItem, Heading, Stack, Text } from '@alma-oss/spirit-web-react';

export interface PageIntroBreadcrumb {
  name: string;
  href: string;
}

interface PageIntroProps {
  title: string;
  description?: string;
  /** The path to the page without the homepage, which is always first. The last item is the current page. */
  breadcrumbs: PageIntroBreadcrumb[];
}

// The start of the content of a documentation page: breadcrumbs, the title, and an optional description.
// It sits in the content column, so the side columns of the page start at the top next to it.
const PageIntro = ({ title, description = '', breadcrumbs }: PageIntroProps) => (
  <Stack spacing="space-700" marginBottom="space-1100">
    <Breadcrumbs>
      <BreadcrumbsItem href="/">Spirit</BreadcrumbsItem>
      {breadcrumbs.map((breadcrumb, index) => (
        <BreadcrumbsItem key={breadcrumb.href} href={breadcrumb.href} isCurrent={index === breadcrumbs.length - 1}>
          {breadcrumb.name}
        </BreadcrumbsItem>
      ))}
    </Breadcrumbs>
    <Heading elementType="h1" size="large" emphasis="bold" UNSAFE_className="docs-display-small">
      {title}
    </Heading>
    {description && (
      <Text elementType="p" size="large" textColor="secondary">
        {description}
      </Text>
    )}
  </Stack>
);

export default PageIntro;
