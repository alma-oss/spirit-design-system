'use client';

import React, { useState } from 'react';
import { type AccordionOpenStateType } from '../../../types';
import Accordion from '../Accordion';
import AccordionContent from '../AccordionContent';
import AccordionHeader from '../AccordionHeader';
import AccordionItem from '../AccordionItem';
import toggleValueByType from './toggleValueByType';

const AccordionOpenOnPrint = () => {
  const [openState, setOpenState] = useState<AccordionOpenStateType>([]);

  const toggle = (id: string) => {
    setOpenState(toggleValueByType(id, openState));
  };

  return (
    <Accordion open={openState} toggle={toggle}>
      <AccordionItem id="accordion-item-open-on-print-0">
        <AccordionHeader>Accordion Item no. 1 (open on print)</AccordionHeader>
        <AccordionContent isOpenOnPrint>
          Sit amet interdum, accumsan dolor sit amet posuere vel arcu mauris placerat non mauris, non sed vitae
          curabitur odio leo. Dignissim tristique, consequat vel arcu et nisi odio leo pretium accumsan condimentum at
          sem, mauris aenean aliquet enim.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem id="accordion-item-open-on-print-1">
        <AccordionHeader>Accordion Item no. 2 (closed on print)</AccordionHeader>
        <AccordionContent>
          Non suspendisse, maximus suscipit tortor non mauris bibendum felis scelerisque bibendum, nam augue scelerisque
          non nulla. Erat nec, integer nec egestas integer consequat cursus sed porttitor, dolor sit amet lorem ipsum
          consectetur porta.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default AccordionOpenOnPrint;
