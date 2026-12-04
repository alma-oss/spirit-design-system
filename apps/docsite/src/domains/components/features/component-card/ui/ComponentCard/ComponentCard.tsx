'use client';

import { EmotionColors, Link, Tag } from '@alma-oss/spirit-web-react';
import { routes } from '@local/domains/routing/routes';
import useIsComponentUnstable from '@local/hooks/useIsComponentUnstable';
import Image from 'next/image';
import NextLink from 'next/link';
import React from 'react';
import { type ComponentCatalogEntry, isUtilityComponent } from '../../../component-catalog';
import { PreviewFrame } from '../PreviewFrame';
import './ComponentCard.scss';

interface ComponentCardProps {
  entry: ComponentCatalogEntry;
}

const ComponentCard = ({ entry }: ComponentCardProps) => {
  const { name: component, description, illustration } = entry;
  const isUnstable = useIsComponentUnstable(component.toLowerCase());
  const isUtility = isUtilityComponent(component);

  return (
    <li className="ComponentCard">
      <PreviewFrame isOutlined={isUtility}>
        {illustration && <Image src={illustration} width={216} height={173} alt="" />}
      </PreviewFrame>
      <span className="ComponentCard__badge">
        <Tag size="small" color={isUnstable ? EmotionColors.WARNING : EmotionColors.SUCCESS} isSubtle>
          {isUnstable ? 'Unstable' : 'Stable'}
        </Tag>
      </span>
      <div className="ComponentCard__text">
        <Link
          elementType={NextLink}
          href={routes.component(component)}
          color="primary"
          underlined="never"
          isStretched
          UNSAFE_className="typography-body-large-semibold ComponentCard__name"
        >
          {component}
        </Link>
        <p className="typography-body-small-regular text-secondary ComponentCard__description">{description}</p>
      </div>
    </li>
  );
};

export default ComponentCard;
