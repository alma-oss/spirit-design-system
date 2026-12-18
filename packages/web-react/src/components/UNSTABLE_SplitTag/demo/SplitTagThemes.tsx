import React from 'react';
import { Box } from '../../Box';
import { Flex } from '../../Flex';
import SplitTagLocationRadius from './SplitTagLocationRadius';

const SplitTagThemes = () => (
  <Flex spacing="space-600" isWrapping marginBottom="space-1700">
    <Box theme="theme-light-on-brand" backgroundColor="primary" padding="space-800" borderRadius="300">
      <SplitTagLocationRadius
        color="selected"
        id="split-tag-theme-default"
        isSubtle
        popoverTheme="theme-light-default"
      />
    </Box>
    <Box backgroundColor="secondary" padding="space-800" borderRadius="300">
      <SplitTagLocationRadius color="selected" id="split-tag-theme-on-brand" popoverTheme="theme-light-on-brand" />
    </Box>
  </Flex>
);

export default SplitTagThemes;
