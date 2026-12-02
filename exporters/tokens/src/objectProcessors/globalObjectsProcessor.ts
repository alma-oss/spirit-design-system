import { COLOR_KEY, COLOR_SCSS_SUFFIX, TYPOGRAPHY_KEY } from '../constants';
import { isTypographyStyleLeaf, type StylesObjectType } from '../core/types';
import type { FormatGenerator } from '../formats';

/**
 * Name of a group out of the name of its variable: without the suffix of the color groups and without the `$`.
 *
 * @param colorVariable
 * @param suffix - Suffix of the color groups of a format, see `colorGroupSuffix` of a format
 */
export const parseGroupName = (colorVariable: string, suffix: string) =>
  colorVariable.replace(suffix, '').replace('$', '');

export const colorGroupsReducer = (accumulatedColorKeys: { [key: string]: string }, currentColorKey: string) => ({
  ...accumulatedColorKeys,
  [parseGroupName(currentColorKey, COLOR_SCSS_SUFFIX)]: currentColorKey,
});

export const typographyGroupReducer = (
  accumulatedTypographyKeys: { [key: string]: string },
  currentTypographyKey: string,
) => ({
  ...accumulatedTypographyKeys,
  [parseGroupName(currentTypographyKey, COLOR_SCSS_SUFFIX)]: currentTypographyKey,
});

export const createGlobalColorsObject = (colorKeys: Array<string>, format: FormatGenerator) => {
  return colorKeys.reduce((accumulatedColorKeys: { [key: string]: string }, currentColorKey: string) => {
    return {
      ...accumulatedColorKeys,
      [parseGroupName(currentColorKey, format.colorGroupSuffix)]: currentColorKey,
    };
  }, {});
};

export const createGlobalTypographyObject = (typographyKeys: Array<string>) => {
  return typographyKeys.reduce(typographyGroupReducer, {});
};

const hasTypographyDeclaration = (value: unknown): boolean => {
  if (isTypographyStyleLeaf(value)) {
    return true;
  }

  if (typeof value === 'object' && value !== null) {
    return Object.values(value).some(hasTypographyDeclaration);
  }

  return false;
};

export const addGlobalColorsToStylesObject = (
  stylesObject: StylesObjectType,
  format: FormatGenerator,
): StylesObjectType => {
  const colorKeys = Object.keys(stylesObject).filter((key) => key.endsWith(format.colorGroupSuffix));

  if (colorKeys.length === 0) {
    return stylesObject;
  }

  const colorsObject = createGlobalColorsObject(colorKeys, format);

  return { ...stylesObject, [format.rootKey(COLOR_KEY)]: colorsObject };
};

export const addGlobalTypographyToStylesObject = (
  stylesObject: StylesObjectType,
  format: FormatGenerator,
): StylesObjectType => {
  const typographyKeys = Object.entries(stylesObject)
    .filter(([, value]) => hasTypographyDeclaration(value))
    .map(([key]) => key);

  if (typographyKeys.length === 0) {
    return stylesObject;
  }

  const typographyObject = createGlobalTypographyObject(typographyKeys);

  // Typography has multiple groups, which creates multiple '$styles' objects.
  // After merging the '$styles' objects together, they remain in the middle of the tokens,
  // so we need to move them to the end of the file using the 'moveToTheEnd' flag,
  // which will be removed in the final output.
  return { ...stylesObject, [format.rootKey(TYPOGRAPHY_KEY)]: { ...typographyObject, moveToTheEnd: 'true' } };
};
