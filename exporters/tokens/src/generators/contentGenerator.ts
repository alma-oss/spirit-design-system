import {
  type DesignToken,
  type DeviceDimensionMap,
  type FontReplacement,
  type StylesObjectType,
  type TokenIndex,
  TokenTypeEnum,
  type FontSizeBaseMap,
} from '../core/types';
import { FileData } from '../config/fileConfig';
import { indentAndFormat } from '../formatters/stylesFormatter';
import { convertToJs, convertToScss } from '../formatters/stylesObjectFormatter';
import { deepMergeObjects } from '../helpers/objectHelper';
import { generateCssVariableReferencesFromTokens, generateStylesFromTokens } from './stylesGenerator';
import { generateStylesObjectFromTokens } from './stylesObjectGenerator';
import { findTokenPrefix } from '../helpers/findTokenPrefix';
import { filterExcludedTokens } from '../filters/excludedTokens';
import { generateMixinFromTokens } from './mixinGenerator';
import { getFontSizeBaseMap } from '../helpers/unitHelper';
import { getTokenGroup } from '../helpers/tokenHelper';

// Add disclaimer to the top of the content
export const addDisclaimer = (content: string): string => {
  return `/* This file was generated, don't change manually */\n${content}`;
};

export const filterTokensByTypeAndGroup = (
  tokens: DesignToken[],
  type: TokenTypeEnum,
  group: string,
  excludeGroupNames: string[] | null | undefined,
) => {
  const filteredTokens = filterExcludedTokens(tokens);

  return filteredTokens.filter((token) => {
    const hasMatchingType = token.type === type;
    // Check if the group matches the first part of the token path (the actual group, not a subgroup)
    const tokenGroup = getTokenGroup(token);
    const isInGroup = tokenGroup === group.toLowerCase();

    // Also check if this token's group should be excluded
    const isExcluded = excludeGroupNames?.some((excludedGroup) => tokenGroup === excludedGroup.toLowerCase());

    return hasMatchingType && isInGroup && !isExcluded;
  });
};

export const filterTokensByType = (
  tokens: DesignToken[],
  type: TokenTypeEnum,
  excludeGroupNames: string[] | null | undefined,
) => {
  const filteredTokens = filterExcludedTokens(tokens);

  return filteredTokens.filter((token) => {
    const hasMatchingType = token.type === type;

    // Also check if this token's group should be excluded
    if (excludeGroupNames && excludeGroupNames.length > 0) {
      const tokenGroup = getTokenGroup(token);
      const isExcluded = excludeGroupNames.some((excludedGroup) => tokenGroup === excludedGroup.toLowerCase());

      return hasMatchingType && !isExcluded;
    }

    return hasMatchingType;
  });
};

const addEmptyLineBetweenTokenGroups = (index: number, length: number): string => {
  return index !== length - 1 ? '\n\n' : '\n';
};

type ProcessTokensResult = {
  styles: string;
  stylesObject: StylesObjectType;
};

/**
 * Leaves the top-level group out of the names of the tokens. The name path of a token is the path of its group and the
 * group itself, so a token of a top-level group (a name path of one part) has nothing to leave out.
 *
 * @param tokens
 */
export const omitTopLevelGroupFromNamePaths = (tokens: DesignToken[]): DesignToken[] =>
  tokens.map((token) => {
    const namePath = token.metadata.namePath ?? token.metadata.groupPath;

    return namePath.length > 1 ? { ...token, metadata: { ...token.metadata, namePath: namePath.slice(1) } } : token;
  });

const processTokensForType = (
  filteredTokens: DesignToken[],
  tokenType: TokenTypeEnum,
  tokenIndex: TokenIndex,
  tokenPrefix: string,
  hasParentPrefix: boolean,
  sortByNumValue: boolean,
  hasJsOutput: boolean,
  fontSizeBaseMap: FontSizeBaseMap,
  hasCssVariableReferences: boolean,
  cssVariablePrefix: string,
  deviceDimensions?: DeviceDimensionMap,
  fontReplacements: FontReplacement[] = [],
): ProcessTokensResult => {
  let styles = '';

  // Generate css tokens
  if (tokenType !== TokenTypeEnum.Typography) {
    const generatedStyles = hasCssVariableReferences
      ? generateCssVariableReferencesFromTokens(
          filteredTokens,
          tokenPrefix,
          cssVariablePrefix,
          hasParentPrefix,
          sortByNumValue,
          hasJsOutput,
        )
      : generateStylesFromTokens(
          filteredTokens,
          tokenIndex,
          tokenPrefix,
          hasParentPrefix,
          sortByNumValue,
          hasJsOutput,
          fontSizeBaseMap,
        );
    if (generatedStyles) {
      styles += generatedStyles;
      styles += '\n\n';
    }
  }

  // Generate css object
  const groupStylesObject = generateStylesObjectFromTokens(
    filteredTokens,
    hasParentPrefix,
    hasJsOutput,
    sortByNumValue,
    deviceDimensions,
    fontSizeBaseMap,
    tokenIndex,
    fontReplacements,
  );

  return {
    styles,
    stylesObject: groupStylesObject,
  };
};

type ExportTemplateCallback = (entriesLength: number) => (entry: [string, unknown], index: number) => string;

const jsExportTemplate: ExportTemplateCallback = (entriesLength) => {
  return ([key, obj], index) => {
    return `export const ${key} = {\n${convertToJs(obj as StylesObjectType)}\n};${addEmptyLineBetweenTokenGroups(index, entriesLength)}`;
  };
};

const scssExportTemplate: ExportTemplateCallback = (entriesLength) => {
  return ([key, obj], index) => {
    return `${key}: (\n${convertToScss(obj as StylesObjectType)}\n) !default;${addEmptyLineBetweenTokenGroups(index, entriesLength)}`;
  };
};

const generateObjectOutput = (stylesObject: StylesObjectType, callback: ExportTemplateCallback) => {
  const entries = Object.entries(stylesObject);

  return entries.map(callback(entries.length)).join('');
};

export const generateJsObjectOutput = (stylesObject: StylesObjectType): string => {
  return generateObjectOutput(stylesObject, jsExportTemplate);
};

export const generateScssObjectOutput = (stylesObject: StylesObjectType): string => {
  return generateObjectOutput(stylesObject, scssExportTemplate);
};

export const getGroups = (
  tokens: DesignToken[],
  excludeGroupNames: string[] | null,
  groupNames: string[] | undefined,
): string[] => {
  let groups;
  const excludeGroupNamesNormalized = excludeGroupNames?.map((name) => name.toLowerCase()) ?? null;
  const groupNamesNormalized = groupNames?.map((name) => name.toLowerCase()) ?? [];

  if (excludeGroupNamesNormalized && excludeGroupNamesNormalized.length > 0) {
    const filteredTokens = tokens.filter((token) => {
      // Check if the excluded group matches the first part of the token path (the actual group, not a subgroup)
      const tokenGroup = getTokenGroup(token);

      return !excludeGroupNamesNormalized.some((excludedGroup) => tokenGroup === excludedGroup);
    });

    const restOfGroupNames = filteredTokens.reduce((acc: string[], token) => {
      const groupName = getTokenGroup(token);
      if (groupName && !acc.includes(groupName)) {
        acc.push(groupName);
      }

      return acc;
    }, []);

    groups = [...new Set(restOfGroupNames)];
  } else {
    groups = groupNamesNormalized;
  }

  return groups;
};

export interface GenerateFileContent {
  tokens: DesignToken[];
  /** Id-addressable view of all tokens, to follow the references between them. */
  tokenIndex: TokenIndex;
  fileData: FileData;
  hasJsOutput: boolean;
  deviceDimensions?: DeviceDimensionMap;
  fontSizeBaseMapOverride?: FontSizeBaseMap;
  /** Replacements of the font family of the typography styles. */
  fontReplacements?: FontReplacement[];
}

export const generateFileContent = ({
  tokens,
  tokenIndex,
  fileData,
  hasJsOutput,
  deviceDimensions,
  fontSizeBaseMapOverride,
  fontReplacements,
}: GenerateFileContent) => {
  let styledTokens = '';
  let stylesObject: StylesObjectType = {};
  const mixinTokens: DesignToken[] = [];
  const fontSizeBaseMap = fontSizeBaseMapOverride ?? getFontSizeBaseMap(tokens);
  const {
    collection,
    prepareTokens,
    excludeGroupNames = null,
    groupNames,
    mixinName = null,
    cssVariablePrefix = '',
    hasCssVariableReferences = false,
    hasParentPrefix = true,
    hasStylesObject = true,
    hasTopLevelGroupPrefix = true,
    sortByNumValue = false,
    tokenTypes,
  } = fileData;
  // Check if group filtering should be applied
  // Apply group filtering if:
  // 1. groupNames is provided and not empty, OR
  // 2. excludeGroupNames is provided (which means we want to filter by groups, excluding some)
  const shouldFilterByGroup =
    (groupNames && groupNames.length > 0 && groupNames[0] !== '') ||
    (excludeGroupNames && excludeGroupNames.length > 0);

  // Calculate token prefix once since it doesn't depend on tokenType
  const tokenPrefix = findTokenPrefix(tokens);
  const preparedTokens = prepareTokens ? prepareTokens(tokens) : tokens;
  const collectionTokens = collection
    ? preparedTokens.filter((token) => token.metadata.collection === collection)
    : preparedTokens;
  const fileTokens = hasTopLevelGroupPrefix ? collectionTokens : omitTopLevelGroupFromNamePaths(collectionTokens);

  // Iterate over token types and groups to filter tokens
  const getTokenListsForType = (tokenType: TokenTypeEnum): DesignToken[][] => {
    if (!shouldFilterByGroup) {
      return [filterTokensByType(fileTokens, tokenType, excludeGroupNames)];
    }

    // When excludeGroupNames is provided but no groupNames, we need to filter by type first
    // to avoid including groups from other token types
    const tokensToConsider =
      groupNames && groupNames.length > 0 && groupNames[0] !== ''
        ? fileTokens
        : filterTokensByType(fileTokens, tokenType, excludeGroupNames);

    return getGroups(tokensToConsider, excludeGroupNames, groupNames).map((group) =>
      filterTokensByTypeAndGroup(fileTokens, tokenType, group, excludeGroupNames),
    );
  };

  tokenTypes.forEach((tokenType) => {
    getTokenListsForType(tokenType).forEach((filteredTokens) => {
      const result = processTokensForType(
        filteredTokens,
        tokenType,
        tokenIndex,
        tokenPrefix,
        hasParentPrefix,
        sortByNumValue,
        hasJsOutput,
        fontSizeBaseMap,
        hasCssVariableReferences,
        cssVariablePrefix,
        deviceDimensions,
        fontReplacements,
      );

      styledTokens += result.styles;
      mixinTokens.push(...filteredTokens);
      stylesObject = deepMergeObjects(stylesObject, result.stylesObject);
    });
  });

  // Remove trailing newlines from styledTokens
  const trimmedStyledTokens = styledTokens.trimEnd();
  let content = trimmedStyledTokens;

  // convert css object to scss or js structure based on file extension
  if (hasStylesObject) {
    const objectOutput = hasJsOutput ? generateJsObjectOutput(stylesObject) : generateScssObjectOutput(stylesObject);
    // Add newline separator only if there's existing content
    if (content) {
      content += '\n\n';
    }
    content += objectOutput;
  }

  if (!hasJsOutput && mixinName) {
    // Add newline separator only if there's existing content
    if (content) {
      content += '\n\n';
    }
    content += generateMixinFromTokens(
      mixinTokens,
      tokenPrefix,
      hasParentPrefix,
      sortByNumValue,
      mixinName,
      cssVariablePrefix,
    );
  }

  return {
    content: addDisclaimer(indentAndFormat(content, hasJsOutput)),
  };
};
