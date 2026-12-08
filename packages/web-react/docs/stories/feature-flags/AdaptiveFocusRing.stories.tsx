import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { type ReactNode } from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  CardLink,
  CardTitle,
  CloseButton,
  Container,
  Flex,
  Link,
  Tag,
  Text,
} from '../../../src/components';
import type { ColorSchemeType } from '../../../src/types';

const meta: Meta = {
  title: 'Experimental/Feature Flags/Adaptive Focus Ring',
};

export default meta;

type Story = StoryObj;

type SurfaceProps = {
  children: ReactNode;
  colorScheme: ColorSchemeType;
  label: string;
};

const Surface = ({ children, colorScheme, label }: SurfaceProps) => (
  <Box colorScheme={colorScheme} padding="space-800">
    <Flex direction="vertical" spacing="space-600">
      <Text>{label}</Text>
      <div>{children}</div>
    </Flex>
  </Box>
);

export const AdaptiveFocusRing: Story = {
  name: 'Feature Flag: Adaptive Focus Ring',
  render: () => (
    <Container>
      <div className="spirit-feature-enable-v6-adaptive-focus-ring">
        <Flex isWrapping spacing="space-600">
          <Surface colorScheme="neutral-basic" label="Dark box, light Tag: ring follows the Tag">
            <Tag isSubtle>
              <span>Light Tag</span>
              <CloseButton size="xsmall" strings={{ closeAria: 'Remove Light Tag' }} />
            </Tag>
          </Surface>
          <Surface colorScheme="emotion-informative-subtle" label="Light box, dark Tag: ring follows the Tag">
            <Tag color="selected">
              <span>Dark Tag</span>
              <CloseButton size="xsmall" strings={{ closeAria: 'Remove Dark Tag' }} />
            </Tag>
          </Surface>
          <Surface colorScheme="neutral-basic" label="Dark box, focused light Tag: ring from the box">
            <Tag elementType="button" isSubtle>
              Light interactive Tag
            </Tag>
          </Surface>
          <Surface colorScheme="neutral-subtle" label="Light box, focused dark Tag: ring from the box">
            <Tag elementType="button">Dark interactive Tag</Tag>
          </Surface>
          <Surface colorScheme="neutral-subtle" label="Light box, focused Success Button: ring from the box">
            <Button color="success">Success Button</Button>
          </Surface>
          <Surface colorScheme="neutral-basic" label="Dark box, focused light Button: ring from the box">
            <Button color="secondary">Secondary Button</Button>
          </Surface>
          <Surface colorScheme="neutral-basic" label="Dark box, Card with CardLink: ring on the Card, from the box">
            <Card isBoxed>
              <CardBody>
                <CardTitle>
                  <CardLink href="#">Clickable card title</CardLink>
                </CardTitle>
                <Text>The whole Card is clickable.</Text>
                <Button color="secondary">Save</Button>
              </CardBody>
            </Card>
          </Surface>
          <Surface colorScheme="emotion-informative-basic" label="Dark box, link: ring from the box">
            <Link href="#" color="inherit">
              Link on a dark box
            </Link>
          </Surface>
        </Flex>
      </div>
    </Container>
  ),
};
