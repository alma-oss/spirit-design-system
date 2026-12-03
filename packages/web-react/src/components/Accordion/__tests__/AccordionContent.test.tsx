import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import React from 'react';
import { ariaAttributesTest, classNamePrefixProviderTest, restPropsTest, stylePropsTest } from '@local/tests';
import AccordionContent from '../AccordionContent';
import AccordionItem from '../AccordionItem';

describe('AccordionContent', () => {
  classNamePrefixProviderTest(AccordionContent, 'Collapse');

  stylePropsTest(
    (props: Record<string, unknown>) => (
      <AccordionItem id="accordion-item-example">
        <AccordionContent {...props} data-testid="test-accordion-content" />
      </AccordionItem>
    ),
    'test-accordion-content',
  );

  restPropsTest(AccordionContent, '.Accordion__content');

  ariaAttributesTest(AccordionContent);

  it('should render text children', () => {
    const dom = render(<AccordionContent>Hello World</AccordionContent>);
    const element = dom.container.querySelector('.Collapse') as HTMLElement;

    expect(element.textContent).toBe('Hello World');
  });

  it('should not apply is-open-on-print class by default', () => {
    const dom = render(<AccordionContent>Hello World</AccordionContent>);
    const element = dom.container.querySelector('.Collapse') as HTMLElement;

    expect(element).not.toHaveClass('is-open-on-print');
  });

  it('should apply is-open-on-print class and not pass isOpenOnPrint to the DOM', () => {
    const dom = render(<AccordionContent isOpenOnPrint>Hello World</AccordionContent>);
    const collapseElement = dom.container.querySelector('.Collapse') as HTMLElement;
    const contentElement = dom.container.querySelector('.Accordion__content') as HTMLElement;

    expect(collapseElement).toHaveClass('is-open-on-print');
    expect(contentElement).not.toHaveAttribute('isOpenOnPrint');
  });
});
