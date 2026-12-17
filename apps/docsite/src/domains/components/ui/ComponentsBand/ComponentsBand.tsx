import { type ChildrenProps, Container } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import React from 'react';
import { COMPONENTS_BAND_VARIANTS, type ComponentsBandVariant } from './constants';
import './ComponentsBand.scss';

interface ComponentsBandProps extends ChildrenProps {
  variant?: ComponentsBandVariant;
}

// A full-width block of a components page. Listing variants (`header`, `heading`, `grid`) have no lines. Detail
// variants carry the vertical lines of the page in their container: the header, the playground, the tab strip and
// the content blocks. Lines over the whole width separate the header, the playground and the tabs.
const ComponentsBand = ({ variant = COMPONENTS_BAND_VARIANTS.GRID, children }: ComponentsBandProps) => (
  <div
    className={classNames('ComponentsBand', {
      'ComponentsBand--header': variant === COMPONENTS_BAND_VARIANTS.HEADER,
      'ComponentsBand--detailHeader': variant === COMPONENTS_BAND_VARIANTS.DETAIL_HEADER,
      'ComponentsBand--playground': variant === COMPONENTS_BAND_VARIANTS.PLAYGROUND,
      'ComponentsBand--tabs': variant === COMPONENTS_BAND_VARIANTS.TABS,
      'ComponentsBand--content': variant === COMPONENTS_BAND_VARIANTS.CONTENT,
    })}
  >
    <Container
      size="xlarge"
      UNSAFE_className={classNames('ComponentsBand__container', {
        'ComponentsBand__container--header': variant === COMPONENTS_BAND_VARIANTS.HEADER,
        'ComponentsBand__container--heading': variant === COMPONENTS_BAND_VARIANTS.HEADING,
        'ComponentsBand__container--grid': variant === COMPONENTS_BAND_VARIANTS.GRID,
        'ComponentsBand__container--detailHeader': variant === COMPONENTS_BAND_VARIANTS.DETAIL_HEADER,
        'ComponentsBand__container--playground': variant === COMPONENTS_BAND_VARIANTS.PLAYGROUND,
        'ComponentsBand__container--tabs': variant === COMPONENTS_BAND_VARIANTS.TABS,
        'ComponentsBand__container--content': variant === COMPONENTS_BAND_VARIANTS.CONTENT,
      })}
    >
      {children}
    </Container>
  </div>
);

export default ComponentsBand;
