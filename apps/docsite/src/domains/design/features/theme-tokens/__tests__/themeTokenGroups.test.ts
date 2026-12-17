import { getThemeTokenGroups, type ThemeToken, type ThemeTokenGroupDefinition } from '../themeTokenGroups';

const token = (name: string): ThemeToken => ({ name, values: ['#000', '#fff'] });

const DEFINITIONS: ThemeTokenGroupDefinition[] = [
  { prefix: 'border', title: 'Border', description: 'Lines.' },
  { prefix: 'emotion', title: 'Emotion', description: 'Feelings.', isSplit: true },
  { prefix: 'component-header', title: 'Header', description: 'Header.' },
];

describe('getThemeTokenGroups', () => {
  it('should sort the tokens into the groups in the order of the definitions', () => {
    const groups = getThemeTokenGroups(
      [token('component-header-border'), token('border-basic'), token('border-focus')],
      DEFINITIONS,
    );

    expect(groups).toEqual([
      {
        id: 'border',
        title: 'Border',
        description: 'Lines.',
        sections: [{ id: '', title: '', tokens: [token('border-basic'), token('border-focus')] }],
      },
      {
        id: 'component-header',
        title: 'Header',
        description: 'Header.',
        sections: [{ id: '', title: '', tokens: [token('component-header-border')] }],
      },
    ]);
  });

  it('should split a group by the word after its prefix', () => {
    const [group] = getThemeTokenGroups(
      [token('emotion-success-border'), token('emotion-danger-border'), token('emotion-success-content')],
      DEFINITIONS,
    );

    expect(group?.sections).toEqual([
      {
        id: 'emotion-success',
        title: 'Success',
        tokens: [token('emotion-success-border'), token('emotion-success-content')],
      },
      { id: 'emotion-danger', title: 'Danger', tokens: [token('emotion-danger-border')] },
    ]);
  });

  it('should keep the title of the group in a section named by a number', () => {
    const [group] = getThemeTokenGroups(
      [token('accent-01-border')],
      [{ prefix: 'accent', title: 'Accent', description: 'Extra.', isSplit: true }],
    );

    expect(group?.sections[0]?.title).toBe('Accent 01');
  });

  it('should list the set sections first, in their order and with their titles', () => {
    const [group] = getThemeTokenGroups(
      [token('link-state-visited'), token('link-primary-state-hover'), token('link-new-state-hover')],
      [
        {
          prefix: 'link',
          title: 'Link',
          description: 'Links.',
          isSplit: true,
          sections: [
            { prefix: 'link-primary', title: 'Primary' },
            { prefix: 'link-secondary', title: 'Secondary' },
            { prefix: 'link-state-visited', title: 'Visited' },
          ],
        },
      ],
    );

    expect(group?.sections).toEqual([
      { id: 'link-primary', title: 'Primary', tokens: [token('link-primary-state-hover')] },
      { id: 'link-state-visited', title: 'Visited', tokens: [token('link-state-visited')] },
      { id: 'link-new', title: 'New', tokens: [token('link-new-state-hover')] },
    ]);
  });

  it('should put the tokens of no set section first without a title', () => {
    const [group] = getThemeTokenGroups(
      [token('border-basic'), token('border-interactive-state-hover'), token('border-focus')],
      [
        {
          prefix: 'border',
          title: 'Border',
          description: 'Lines.',
          sections: [{ prefix: 'border-interactive', title: 'Interactive' }],
        },
      ],
    );

    expect(group?.sections).toEqual([
      { id: '', title: '', tokens: [token('border-basic'), token('border-focus')] },
      { id: 'border-interactive', title: 'Interactive', tokens: [token('border-interactive-state-hover')] },
    ]);
  });

  it('should list the tokens with a set order first and keep the order of the others', () => {
    const [group] = getThemeTokenGroups(
      [token('border-zebra'), token('border-basic'), token('border-focus'), token('border-accent')],
      [{ prefix: 'border', title: 'Border', description: 'Lines.', tokenOrder: ['border-focus', 'border-basic'] }],
    );

    expect(group?.sections[0]?.tokens.map(({ name }) => name)).toEqual([
      'border-focus',
      'border-basic',
      'border-zebra',
      'border-accent',
    ]);
  });

  it('should match the prefix by whole words and list the other tokens last', () => {
    const groups = getThemeTokenGroups([token('borderline'), token('border-basic')], DEFINITIONS);

    expect(groups.map(({ id, sections }) => [id, sections[0]?.tokens])).toEqual([
      ['border', [token('border-basic')]],
      ['other', [token('borderline')]],
    ]);
  });

  it('should leave out the groups without tokens', () => {
    expect(getThemeTokenGroups([], DEFINITIONS)).toEqual([]);
  });

  it('should put every token of the package into one of the groups of the Page', async () => {
    const { fetchThemeTokens } = await import('../themeTokensRepository');
    const groups = getThemeTokenGroups(fetchThemeTokens());

    expect(groups.some(({ id }) => id === 'other')).toBe(false);
  });
});
