import { importedTypeNames } from '../docgenProps';

describe('importedTypeNames', () => {
  it('should list the capitalized names of a type expression once', () => {
    expect(importedTypeNames("SpiritButtonProps<'button', void, void> & { ref?: PolymorphicRef<'button'> }")).toEqual([
      'SpiritButtonProps',
      'PolymorphicRef',
    ]);
  });

  it('should not import the TypeScript utility types', () => {
    expect(importedTypeNames("Omit<SpiritTagProps<'span'>, 'color'> & Partial<TagProps>")).toEqual([
      'SpiritTagProps',
      'TagProps',
    ]);
  });
});
