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
  parameters: {
    docs: {
      description: {
        component: `Enable with the \`spirit-feature-enable-v6-adaptive-focus-ring\` class on a parent element or the
\`$enable-v6-adaptive-focus-ring\` Sass flag. Every focused element gets a 2px \`outline\` with a 2px offset, black at 80%
opacity on a light background and white at 80% on a dark one.

- The parent picks the color from its \`--spirit-local-background-color\`, so a focused surface (\`Tag\`, \`Button\`)
  never reads its own fill, and a child follows its surface's \`:hover\` and \`:active\` fill.
- A stretched \`CardLink\` hands its ring to the whole \`Card\`; other focusable elements inside keep their own.
- Components that style their own focus state (form fields, \`Slider\`) keep it.
- \`outline\` stays visible in forced colors (high contrast) mode, where browsers remove box shadows.
- Tune it with \`--spirit-focus-ring-alpha\` (\`0.8\`) and \`--spirit-focus-ring-lightness-threshold\` (\`0.6\`).

Tab through the cases below. In the demo app, the header toggle enables the flag on every page.`,
      },
    },
  },
};

export default meta;

type Story = StoryObj;

type SurfaceProps = {
  children: ReactNode;
  colorScheme: ColorSchemeType;
  label?: string;
};

const Surface = ({ children, colorScheme, label }: SurfaceProps) => (
  <Box colorScheme={colorScheme} padding="space-800">
    <Flex direction="vertical" spacing="space-600" alignmentX="left">
      {label && <Text>{label}</Text>}
      {children}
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
          <Surface colorScheme="emotion-danger-basic" label="Dark box, light box, dark Tag">
            <Surface colorScheme="neutral-subtle">
              <Link href="#" color="inherit">
                Link in the light box
              </Link>
              <Tag color="selected">
                <span>Nested dark Tag</span>
                <CloseButton size="xsmall" strings={{ closeAria: 'Remove Nested dark Tag' }} />
              </Tag>
            </Surface>
          </Surface>
          <Surface colorScheme="neutral-subtle" label="Neutral light box, focused Success Button: ring from the box">
            <Button color="success">Success Button</Button>
          </Surface>
          <Surface
            colorScheme="emotion-informative-subtle"
            label="Informative light box, focused Informative Button: ring from the box"
          >
            <Button color="informative">Informative Button</Button>
          </Surface>
          <Surface colorScheme="neutral-basic" label="Dark box, focused light Button: ring from the box">
            <Button color="secondary">Secondary Button</Button>
          </Surface>
          <Surface
            colorScheme="neutral-basic"
            label="Dark box, Card with CardLink: ring on the Card, from the box; Save keeps its own ring"
          >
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
          <Surface colorScheme="emotion-informative-basic" label="Dark box, transparent wrapper">
            <Flex>
              <Link href="#" color="inherit">
                Link in a wrapper
              </Link>
            </Flex>
          </Surface>
        </Flex>
      </div>
    </Container>
  ),
};
