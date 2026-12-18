import React from 'react';
import { Link } from '../../Link';
import Card from '../Card';
import CardBody from '../CardBody';
import CardEyebrow from '../CardEyebrow';
import CardFooter from '../CardFooter';
import CardTitle from '../CardTitle';

/*
 * Anatomy of the component for the documentation site: the definition and the example below describe the same markup.
 * Selectors reflect the current Spirit markup and resolve only inside the example,
 * so update both together whenever the `Card` markup changes.
 */
const anatomy = {
  label: 'Card anatomy',
  definition: {
    id: 'card',
    component: 'Card',
    parts: [
      {
        id: 'card',
        label: 'Card',
        description: 'Groups the content and its footer.',
        target: { selector: '.Card', cardinality: 'one' },
        side: 'left',
      },
      {
        id: 'card-body',
        label: 'Card body',
        description: 'Holds the eyebrow, title and content.',
        parentId: 'card',
        target: { selector: '.CardBody', cardinality: 'one' },
        side: 'right',
      },
      {
        id: 'eyebrow',
        label: 'Eyebrow',
        description: 'Short label shown above the title.',
        optional: true,
        parentId: 'card-body',
        target: { selector: '.CardEyebrow', cardinality: 'zero-or-one' },
        side: 'right',
      },
      {
        id: 'title',
        label: 'Title',
        description: 'Main heading of the card.',
        parentId: 'card-body',
        target: { selector: '.CardTitle', cardinality: 'one' },
        side: 'top',
      },
      {
        id: 'footer',
        label: 'Footer',
        description: 'Actions related to the card content.',
        optional: true,
        parentId: 'card',
        target: { selector: '.CardFooter', cardinality: 'zero-or-one' },
        side: 'bottom',
      },
    ],
  },
  example: (
    <Card isBoxed>
      <CardBody>
        <CardEyebrow>Eyebrow</CardEyebrow>
        <CardTitle isHeading>Card title</CardTitle>
        <p>Supporting text that explains the content.</p>
      </CardBody>
      <CardFooter>
        <Link color="primary" href="#anatomy-card-link">
          Primary action
        </Link>
      </CardFooter>
    </Card>
  ),
};

export default anatomy;
