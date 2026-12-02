import { sampleConfiguration } from '../../../tests/fixtures/sampleConfiguration';
import {
  exampleTypographyTokens,
  expectedTypographyWithFontReplacement,
} from '../../../tests/fixtures/internal-model/exampleTypographyTokens';
import { formatScssTypographyStyle } from '../../formatters/typographyFormatter';
import { getReplacements } from '../stringHelper';
import { typographyStyle } from '../typographyHelper';

describe('typographyStyle with override config', () => {
  it('should return the renamed font and substitute font', () => {
    const mockedToken = exampleTypographyTokens.get('typographyRef1')!;
    const tokenValue = formatScssTypographyStyle(
      typographyStyle(mockedToken.value, true, undefined, undefined, getReplacements(sampleConfiguration, 'Font')),
    );

    expect(tokenValue).toBe(expectedTypographyWithFontReplacement);
  });
});
