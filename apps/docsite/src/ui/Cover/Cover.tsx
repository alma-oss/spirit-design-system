'use client';

import { Button, Flex, Heading, Section } from '@alma-oss/spirit-web-react';
import { GITHUB_URL } from '@local/config/externalLinks';
import NextLink from 'next/link';
import React from 'react';

const Cover = () => (
  <Section size="xlarge" textAlignment="center" backgroundColor="primary">
    <Heading elementType="h1" size="xlarge" fontWeight="bold" UNSAFE_className="docs-display-small">
      Spirit Design System
    </Heading>
    <Heading elementType="h2" size="small" textColor="secondary" marginBottom="space-1000">
      Development Preview
    </Heading>

    <Flex alignmentX="center" alignmentY="center">
      <Button elementType={NextLink} size="large" href="https://spirit.supernova-docs.io/spirit/">
        Docs
      </Button>
      <Button elementType={NextLink} color="secondary" size="large" href={GITHUB_URL}>
        GitHub
      </Button>
    </Flex>
  </Section>
);

export default Cover;
