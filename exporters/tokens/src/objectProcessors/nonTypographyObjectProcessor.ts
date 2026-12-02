import type { FormatGenerator } from '../formats';
import { getTokenAlias, normalizeFirstNamePart } from '../helpers/objectHelper';
import { tokenVariableName } from '../helpers/tokenHelper';
import { toPlural } from '../helpers/stringHelper';
import type { DesignToken, StylesObjectType } from '../core/types';

export const handleNonTypographyTokens = (
  tokenNameParts: string[],
  token: DesignToken,
  hasParentPrefix: boolean,
  stylesObjectRef: StylesObjectType,
  format: FormatGenerator,
): void => {
  let currentObject = stylesObjectRef;

  tokenNameParts.forEach((part, index) => {
    const modifiedPart = index === 0 ? normalizeFirstNamePart(part, token.type, format) : part;

    if (index === tokenNameParts.length - 1) {
      const tokenValue = format.variableName(tokenVariableName(token, hasParentPrefix));
      const tokenAlias = getTokenAlias(token, format);
      const rootTokenAlias = format.rootKey(toPlural(tokenAlias));
      const devicePart = format.deviceName(token.metadata.device ?? '');

      if (devicePart !== '') {
        currentObject[index === 0 ? rootTokenAlias : tokenAlias] = { [devicePart]: tokenValue };
      } else {
        currentObject[tokenAlias] = tokenValue;
      }
    } else {
      const key = format.outputName(modifiedPart);
      currentObject[key] = currentObject[modifiedPart] || {};
      currentObject = currentObject[key] as StylesObjectType;
    }
  });
};
