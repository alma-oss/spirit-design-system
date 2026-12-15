import { Heading, type SpiritHeadingProps } from '@alma-oss/spirit-web-react';
import { TOKEN_TAGS, type TokenTagName } from '../model/tokenTags';
import TokenTable from './TokenTable';

interface TokenTagProps {
  name: TokenTagName;
  /** Token group, for example the theme color group of `ThemeColorTokens`. */
  group?: string;
  /** Heading scale of the surrounding page, so section titles match its markdown headings. */
  headingProps: Pick<SpiritHeadingProps, 'size' | 'marginTop' | 'marginBottom' | 'fontWeight'>;
}

const TokenTag = ({ name, group = undefined, headingProps }: TokenTagProps) => (
  <>
    {TOKEN_TAGS[name]({ group }).map((section) => (
      <div key={section.id}>
        {section.title && (
          <Heading elementType="h3" {...headingProps}>
            {section.title}
          </Heading>
        )}
        <TokenTable tokens={section.tokens} />
      </div>
    ))}
  </>
);

export default TokenTag;
