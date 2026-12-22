import { readFileSync } from 'fs';
import { resolve } from 'path';
import { getRepoRoot } from '@local/config/paths';
import { parse as parseYaml } from 'yaml';
import type { ComponentCategories } from '../features/component-catalog';
import { slugToComponentName } from '../utils/componentSlug';
import { isRecord } from '../utils/isRecord';
import {
  COMPONENT_SPECS_EXTENSION,
  COMPONENT_SPECS_INDEX_FILE,
  type ComponentSpec,
  loadComponentSpecs,
} from './componentSpecsRepository';

const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

interface CategoryDefinition {
  name: string;
  description: string;
}

function guardCategoryDefinition(group: string, definition: unknown): asserts definition is CategoryDefinition {
  if (!isRecord(definition)) {
    throw new Error(`Category "${group}" in ${COMPONENT_SPECS_INDEX_FILE} must be a map with a name and description.`);
  }

  if (!isNonEmptyString(definition.name)) {
    throw new Error(`Category "${group}" in ${COMPONENT_SPECS_INDEX_FILE} must have a name.`);
  }

  if (!isNonEmptyString(definition.description)) {
    throw new Error(`Category "${group}" in ${COMPONENT_SPECS_INDEX_FILE} must have a description.`);
  }
}

function parseCategoryDefinitions(rawIndex: string): Record<string, CategoryDefinition> {
  const parsed: unknown = parseYaml(rawIndex);
  const extensions = isRecord(parsed) && isRecord(parsed.$extensions) ? parsed.$extensions : null;
  const docsite =
    extensions && isRecord(extensions[COMPONENT_SPECS_EXTENSION]) ? extensions[COMPONENT_SPECS_EXTENSION] : null;
  const rawCategories = docsite?.categories;

  if (!isRecord(rawCategories)) {
    throw new Error(
      `${COMPONENT_SPECS_INDEX_FILE} must define "$extensions.${COMPONENT_SPECS_EXTENSION}.categories" as a map of categories.`,
    );
  }

  return Object.fromEntries(
    Object.entries(rawCategories).map(([group, definition]) => {
      guardCategoryDefinition(group, definition);

      return [group, { name: definition.name, description: definition.description }];
    }),
  );
}

// Fail the build on a malformed spec instead of rendering a silently broken listing.
export const parseComponentCategories = (
  rawIndex: string,
  specs: Pick<ComponentSpec, 'id' | 'group'>[],
): ComponentCategories => {
  const definitions = parseCategoryDefinitions(rawIndex);
  const componentsByGroup = new Map<string, string[]>(Object.keys(definitions).map((group) => [group, []]));
  const unknownGroups = new Set<string>();

  for (const spec of specs) {
    const bucket = componentsByGroup.get(spec.group);

    if (!bucket) {
      unknownGroups.add(spec.group);
    } else {
      bucket.push(slugToComponentName(spec.id));
    }
  }

  if (unknownGroups.size > 0) {
    throw new Error(
      `${COMPONENT_SPECS_INDEX_FILE} is missing categories for groups: ${[...unknownGroups].join(', ')}.`,
    );
  }

  const emptyGroups = Object.keys(definitions).filter((group) => (componentsByGroup.get(group)?.length ?? 0) === 0);

  if (emptyGroups.length > 0) {
    throw new Error(`${COMPONENT_SPECS_INDEX_FILE} has empty categories: ${emptyGroups.join(', ')}.`);
  }

  // The result is keyed by name, so a repeated name would silently drop the components of the first category.
  const names = Object.values(definitions).map(({ name }) => name);
  const duplicatedNames = [...new Set(names.filter((name, index) => names.indexOf(name) !== index))];

  if (duplicatedNames.length > 0) {
    throw new Error(`${COMPONENT_SPECS_INDEX_FILE} has categories with the same name: ${duplicatedNames.join(', ')}.`);
  }

  return Object.fromEntries(
    Object.entries(definitions).map(([group, { name, description }]) => [
      name,
      {
        description,
        components: [...(componentsByGroup.get(group) ?? [])].sort(),
      },
    ]),
  );
};

export const fetchComponentCategories = (repoRoot = getRepoRoot()): ComponentCategories =>
  parseComponentCategories(
    readFileSync(resolve(repoRoot, COMPONENT_SPECS_INDEX_FILE), 'utf8'),
    loadComponentSpecs(repoRoot),
  );
