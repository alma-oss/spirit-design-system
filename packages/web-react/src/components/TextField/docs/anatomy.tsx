import React from 'react';
import TextField from '../TextField';

/*
 * Anatomy of the component for the documentation site: the definition and the example below describe the same markup.
 * Selectors reflect the current Spirit markup and resolve only inside the example,
 * so update both together whenever the `TextField` markup changes.
 */
const anatomy = {
  label: 'Text Field anatomy',
  definition: {
    id: 'text-field',
    component: 'TextField',
    parts: [
      {
        id: 'label',
        label: 'Label',
        description: 'Identifies what information the field expects.',
        target: { selector: '.Label', cardinality: 'one' },
        side: 'right',
      },
      {
        id: 'input-container',
        label: 'Input container',
        description: 'Wraps the input and any addons.',
        target: { selector: '.InputContainer', cardinality: 'one' },
        side: 'left',
      },
      {
        id: 'input',
        label: 'Input',
        description: 'Receives the entered value.',
        target: { selector: 'input', cardinality: 'one' },
        parentId: 'input-container',
        side: 'bottom',
      },
      {
        id: 'helper-text',
        label: 'Helper text',
        description: 'Provides supplementary guidance.',
        optional: true,
        target: { selector: '.HelperText', cardinality: 'zero-or-one' },
        side: 'right',
      },
    ],
  },
  example: (
    <TextField
      helperText="Use your work email."
      id="anatomy-text-field"
      label="Email address"
      name="anatomyEmail"
      placeholder="name@example.com"
    />
  ),
};

export default anatomy;
