import type { FormatGenerator } from '../formats';
import { CSS_LAYER_SEPARATOR } from '../constants';
import type { DesignToken, TokenIndex, FontSizeBaseMap } from '../core/types';
import { formatTokenStyleByOutput, getOriginName, getTokenGroup, tokenVariableName } from '../helpers/tokenHelper';
import { transformColorsToVariables, findAllHexColorsInStringAndNormalize } from '../helpers/colorHelper';
import { formatLayerSuffix } from '../helpers/stringHelper';
import { formatShadowValue } from '../formatters/cssValue';
import { resolveTokenReferences } from '../transformations';
import { replacePxWithRem } from '../formatters/unitFormatter';
import { getFontSizeBaseForBreakpoint } from '../helpers/unitHelper';

type ShadowTokenProcessorContext = {
  hasParentPrefix: boolean;
  format: FormatGenerator;
  tokenPrefix: string;
  tokenIndex: TokenIndex;
  fontSizeBaseMap: FontSizeBaseMap;
};

const getDeviceKey = (token: DesignToken): string => {
  const alias = (token.metadata.device ?? '').toLowerCase();
  if (alias) {
    return alias;
  }

  const tokenName = token.name?.toLowerCase() || '';
  const originName = getOriginName(token) || '';
  const combinedName = `${tokenName} ${originName}`;

  if (combinedName.includes('desktop')) {
    return 'desktop';
  }

  if (combinedName.includes('tablet')) {
    return 'tablet';
  }

  if (combinedName.includes('mobile')) {
    return 'mobile';
  }

  // Default fallback to mobile for tokens without breakpoint in name
  return 'mobile';
};

const getBaseFontSize = (fontSizeBaseMap: FontSizeBaseMap, token: DesignToken): number => {
  return getFontSizeBaseForBreakpoint(fontSizeBaseMap, getDeviceKey(token));
};

const SHADOW_LENGTH_NAMES = ['offset-x', 'offset-y', 'blur-radius', 'spread-radius'];
const SHADOW_LAYER_LENGTHS_REGEX = /^(inset )?(\S+) (\S+) (\S+) (\S+)(?= )/;

/**
 * Wraps shadow lengths into CSS variables so they can be overridden per theme.
 * Variables are suffixed with the layer number, e.g. `shadow-100-offset-x-01`.
 *
 * @param name - The shadow token variable name
 * @param shadow - The shadow CSS value, layers separated by `, ` and colors not yet transformed to variables
 * @param tokenPrefix - The CSS variable prefix
 * @returns {string} The shadow with lengths replaced by `var(--{prefix}{name}-{length}, {value})`
 */
export const transformShadowLengthsToVariables = (name: string, shadow: string, tokenPrefix: string): string => {
  // Splitting on `, ` is safe only because `processShadowToken` renders colors as hex, never as `rgba(…, …)`
  const layers = shadow.split(CSS_LAYER_SEPARATOR);

  return layers
    .map((layer, index) => {
      const layerSuffix = formatLayerSuffix(index + 1);

      return layer.replace(SHADOW_LAYER_LENGTHS_REGEX, (_, inset: string | undefined, ...lengths: string[]) => {
        const variables = SHADOW_LENGTH_NAMES.map(
          (lengthName, lengthIndex) =>
            `var(--${tokenPrefix}${name}-${lengthName}${layerSuffix}, ${lengths[lengthIndex]})`,
        );

        return `${inset ?? ''}${variables.join(' ')}`;
      });
    })
    .join(CSS_LAYER_SEPARATOR);
};

/**
 * Processes shadow tokens (with length and color variable transformation and px->rem conversion).
 *
 * Naming is derived by `namingHelper` from the token's name, group path and device (see #DS-2874).
 * The value is read from the internal `DesignToken` model; references between tokens are resolved by the
 * `resolve-references` transformation rule through the model's token index (see #DS-2872).
 *
 * @param shadowToken - The shadow token to process
 * @param ctx - Processing context with token index, prefix, fontSizeBaseMap, and output options
 * @returns {string|null} Formatted token style string or null
 */
export const processShadowToken = (shadowToken: DesignToken, ctx: ShadowTokenProcessorContext): string | null => {
  const { hasParentPrefix, format, tokenPrefix, tokenIndex, fontSizeBaseMap } = ctx;
  const name = tokenVariableName(shadowToken, hasParentPrefix);

  const designToken = resolveTokenReferences(shadowToken, tokenIndex);

  let shadow = formatShadowValue(designToken.value);

  // add group name to the variable if it is not already in the name
  const groupName = hasParentPrefix ? undefined : getTokenGroup(shadowToken);
  shadow = transformShadowLengthsToVariables(name, shadow, tokenPrefix);
  shadow = transformColorsToVariables(name, shadow, tokenPrefix, groupName); // add color variables
  shadow = findAllHexColorsInStringAndNormalize(shadow); // find hex codes and normalize them
  const baseFontSize = getBaseFontSize(fontSizeBaseMap, shadowToken);
  shadow = replacePxWithRem(shadow, baseFontSize); // replace px with rem units

  return formatTokenStyleByOutput(name, shadow, format);
};
