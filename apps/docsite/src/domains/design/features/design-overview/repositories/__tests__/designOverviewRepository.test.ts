import { existsSync } from 'node:fs';
import path from 'node:path';
import { resolveCanonicalFile } from '@local/domains/content/contentRepository';
import { routes } from '@local/domains/routing/routes';
import { type DesignOverviewItem } from '../../types';
import { fetchDesignOverview } from '../designOverviewRepository';

const PICTURES_ROOT = path.join(process.cwd(), 'public', 'design-overview');

const { title, description, resources, sections } = fetchDesignOverview();
const items: DesignOverviewItem[] = [
  ...resources,
  ...sections.flatMap(({ cards = [], tiles = [] }) => [...cards, ...tiles]),
];
const linkedItems = items.filter((item): item is DesignOverviewItem & { href: string } => Boolean(item.href));

describe('fetchDesignOverview', () => {
  it('should return the title and the description of the page', () => {
    expect(title).toBe('Design');
    expect(description).not.toBe('');
  });

  it('should return the design resources and at least one section', () => {
    expect(resources.length).toBeGreaterThan(0);
    expect(sections.length).toBeGreaterThan(0);
  });

  it.each(sections.map((section) => [section.id, section] as const))(
    'should give the section "%s" a title, a description and some items',
    (_id, { title: sectionTitle, description: sectionDescription, cards = [], tiles = [] }) => {
      expect(sectionTitle).not.toBe('');
      expect(sectionDescription).not.toBe('');
      expect(cards.length + tiles.length).toBeGreaterThan(0);
    },
  );

  it('should have a unique id for every section', () => {
    const ids = sections.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should have a unique title within every list of items', () => {
    const lists = [resources, ...sections.flatMap(({ cards, tiles }) => [cards ?? [], tiles ?? []])];

    lists.forEach((list) => {
      const titles = list.map((item) => item.title);

      expect(new Set(titles).size).toBe(titles.length);
    });
  });

  it.each(items.map((item) => [item.title, item] as const))(
    'should describe the item "%s" and point it to an existing picture',
    (_name, { title: itemTitle, description: itemDescription, picture }) => {
      expect(itemTitle).not.toBe('');
      expect(itemDescription).not.toBe('');
      expect(existsSync(path.join(PICTURES_ROOT, `${picture}.svg`))).toBe(true);
    },
  );

  it.each(linkedItems.map(({ title: itemTitle, href }) => [itemTitle, href] as const))(
    'should link the item "%s" to an existing page of the Design section',
    async (_name, href) => {
      expect(href.startsWith(`${routes.design}/`)).toBe(true);
      await expect(resolveCanonicalFile(href.split('/').filter(Boolean))).resolves.not.toBeNull();
    },
  );
});
