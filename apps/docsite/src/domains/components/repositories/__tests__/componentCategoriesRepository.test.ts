import { fetchComponentCategories, parseComponentCategories } from '../componentCategoriesRepository';

describe('fetchComponentCategories', () => {
  it('should place every existing component in exactly one category', () => {
    expect(() => fetchComponentCategories()).not.toThrow();
  });

  it('should have components sorted alphabetically within each category', () => {
    for (const { components } of Object.values(fetchComponentCategories())) {
      const sorted = [...components].sort();

      expect(components).toEqual(sorted);
    }
  });

  it('should have categories sorted alphabetically', () => {
    const categoryNames = Object.keys(fetchComponentCategories());
    const sorted = [...categoryNames].sort();

    expect(categoryNames).toEqual(sorted);
  });
});

describe('parseComponentCategories', () => {
  const indexWithCategories = (categoriesYaml: string) => `$extensions:
  spirit.docsite:
    categories:
${categoriesYaml}`;

  const category = (group: string, name: string, description = 'Single controls.') =>
    `      ${group}:\n        name: ${name}\n        description: ${description}\n`;

  it('should parse categories and group components alphabetically', () => {
    const raw = indexWithCategories(category('component.actions', 'Actions'));

    expect(
      parseComponentCategories(raw, [
        { id: 'link', group: 'component.actions' },
        { id: 'button', group: 'component.actions' },
      ]),
    ).toEqual({
      Actions: { description: 'Single controls.', components: ['Button', 'Link'] },
    });
  });

  it('should join a folded description into one line', () => {
    const raw = `$extensions:
  spirit.docsite:
    categories:
      component.actions:
        name: Actions
        description: >-
          Single
          controls.
`;

    expect(parseComponentCategories(raw, [{ id: 'button', group: 'component.actions' }]).Actions.description).toBe(
      'Single controls.',
    );
  });

  it('should reject a component whose group is not declared in spirit.dsds.yaml', () => {
    const raw = indexWithCategories(category('component.actions', 'Actions'));

    expect(() =>
      parseComponentCategories(raw, [
        { id: 'button', group: 'component.actions' },
        { id: 'card', group: 'component.unknown' },
      ]),
    ).toThrow('docs/spirit.dsds.yaml is missing categories for groups: component.unknown.');
  });

  it('should reject an empty category with no components', () => {
    const raw = indexWithCategories(
      `${category('component.actions', 'Actions')}${category('component.forms', 'Forms')}`,
    );

    expect(() => parseComponentCategories(raw, [{ id: 'button', group: 'component.actions' }])).toThrow(
      'docs/spirit.dsds.yaml has empty categories: component.forms.',
    );
  });

  it('should reject categories that share the same name', () => {
    const raw = indexWithCategories(`${category('component.actions', 'Forms')}${category('component.forms', 'Forms')}`);

    expect(() =>
      parseComponentCategories(raw, [
        { id: 'button', group: 'component.actions' },
        { id: 'select', group: 'component.forms' },
      ]),
    ).toThrow('docs/spirit.dsds.yaml has categories with the same name: Forms.');
  });

  it('should reject an index without $extensions.spirit.docsite.categories', () => {
    expect(() => parseComponentCategories('name: Spirit\n', [])).toThrow(
      'docs/spirit.dsds.yaml must define "$extensions.spirit.docsite.categories" as a map of categories.',
    );
  });

  it('should reject a category that is not a map', () => {
    const raw = indexWithCategories('      component.actions: Actions\n');

    expect(() => parseComponentCategories(raw, [{ id: 'button', group: 'component.actions' }])).toThrow(
      'Category "component.actions" in docs/spirit.dsds.yaml must be a map with a name and description.',
    );
  });

  it('should reject a category without a name', () => {
    const raw = indexWithCategories('      component.actions:\n        description: Single controls.\n');

    expect(() => parseComponentCategories(raw, [{ id: 'button', group: 'component.actions' }])).toThrow(
      'Category "component.actions" in docs/spirit.dsds.yaml must have a name.',
    );
  });

  it('should reject a category without a description', () => {
    const raw = indexWithCategories('      component.actions:\n        name: Actions\n');

    expect(() => parseComponentCategories(raw, [{ id: 'button', group: 'component.actions' }])).toThrow(
      'Category "component.actions" in docs/spirit.dsds.yaml must have a description.',
    );
  });
});
