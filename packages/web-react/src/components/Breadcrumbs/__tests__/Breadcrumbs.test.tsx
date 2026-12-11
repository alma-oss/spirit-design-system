import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import React from 'react';
import {
  classNamePrefixProviderTest,
  elementTypePropsTest,
  restPropsTest,
  stylePropsTest,
  validHtmlAttributesTest,
} from '@local/tests';
import Breadcrumbs from '../Breadcrumbs';

jest.mock('../../../hooks/useIcon');

describe('Breadcrumbs', () => {
  classNamePrefixProviderTest(Breadcrumbs, 'Breadcrumbs');

  stylePropsTest(Breadcrumbs);

  restPropsTest(Breadcrumbs, 'nav');

  validHtmlAttributesTest(Breadcrumbs);
  elementTypePropsTest(Breadcrumbs);

  it('should render breadcrumbs with go back title', () => {
    const dom = render(
      <Breadcrumbs
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
        goBackTitle="test_title"
      />,
    );

    const element = dom.container.querySelectorAll('ol > li > a')[0] as HTMLElement;

    expect(element).toHaveTextContent('test_title');
  });

  it('should resolve strings.back from a translation reference', () => {
    const dom = render(
      <Breadcrumbs
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
        strings={{
          back: { key: 'breadcrumbs.back' },
        }}
      />,
    );

    expect(dom.container.querySelectorAll('ol > li > a')[0]).toHaveTextContent('Go back');
  });

  it('should use the default aria-label on the root element', () => {
    const dom = render(
      <Breadcrumbs
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
      />,
    );

    expect(dom.container.querySelector('nav')).toHaveAttribute('aria-label', 'Breadcrumb');
  });

  it('should override aria-label via strings.navAria', () => {
    const dom = render(
      <Breadcrumbs
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
        strings={{ navAria: 'Drobečková navigace' }}
      />,
    );

    expect(dom.container.querySelector('nav')).toHaveAttribute('aria-label', 'Drobečková navigace');
  });

  it('should allow overriding aria-label with a direct aria-label prop', () => {
    const dom = render(
      <Breadcrumbs
        aria-label="Custom navigation"
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
      />,
    );

    expect(dom.container.querySelector('nav')).toHaveAttribute('aria-label', 'Custom navigation');
  });

  it('should fall back to the default aria-label when aria-label is undefined', () => {
    const dom = render(
      <Breadcrumbs
        aria-label={undefined}
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
      />,
    );

    expect(dom.container.querySelector('nav')).toHaveAttribute('aria-label', 'Breadcrumb');
  });

  it('should render the default back item from the translation catalog', () => {
    const dom = render(
      <Breadcrumbs
        items={[
          { title: 'test', url: '/test' },
          { title: 'test_2', url: '/test_2' },
        ]}
      />,
    );

    expect(dom.container.querySelectorAll('ol > li > a')[0]).toHaveTextContent('Go back');
    expect(dom.container.querySelectorAll('ol > li')).toHaveLength(3);
  });
});
