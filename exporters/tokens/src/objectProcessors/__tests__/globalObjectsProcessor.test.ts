import { scssFormat } from '../../formats/scss';
import { tsFormat } from '../../formats/ts';
import { type StylesObjectType, typographyStyleLeaf } from '../../core/types';
import {
  addGlobalColorsToStylesObject,
  addGlobalTypographyToStylesObject,
  colorGroupsReducer,
  createGlobalColorsObject,
  createGlobalTypographyObject,
  parseGroupName,
  typographyGroupReducer,
} from '../globalObjectsProcessor';

describe('globalObjectsProcessor', () => {
  describe('parseGroupName', () => {
    it('should parse SCSS color group name', () => {
      expect(parseGroupName('$background-colors', scssFormat.colorGroupSuffix)).toBe('background');
      expect(parseGroupName('$action-colors', scssFormat.colorGroupSuffix)).toBe('action');
    });

    it('should parse JS color group name', () => {
      expect(parseGroupName('backgroundColors', tsFormat.colorGroupSuffix)).toBe('background');
      expect(parseGroupName('actionColors', tsFormat.colorGroupSuffix)).toBe('action');
    });

    it('should handle name without suffix', () => {
      expect(parseGroupName('background', scssFormat.colorGroupSuffix)).toBe('background');
      expect(parseGroupName('background', tsFormat.colorGroupSuffix)).toBe('background');
    });
  });

  describe('colorGroupsReducer', () => {
    it('should reduce color keys', () => {
      const accumulated = { action: '$action-colors' };
      const result = colorGroupsReducer(accumulated, '$background-colors');

      expect(result).toEqual({
        action: '$action-colors',
        background: '$background-colors',
      });
    });

    it('should handle empty accumulator', () => {
      const result = colorGroupsReducer({}, '$action-colors');

      expect(result).toEqual({
        action: '$action-colors',
      });
    });
  });

  describe('typographyGroupReducer', () => {
    it('should reduce typography keys', () => {
      const accumulated = { 'heading-xlarge': '$heading-xlarge-bold' };
      const result = typographyGroupReducer(accumulated, '$heading-xlarge-italic');

      expect(result).toEqual({
        'heading-xlarge': '$heading-xlarge-bold',
        'heading-xlarge-italic': '$heading-xlarge-italic',
      });
    });

    it('should handle empty accumulator', () => {
      const result = typographyGroupReducer({}, '$heading-xlarge-bold');

      expect(result).toEqual({
        'heading-xlarge-bold': '$heading-xlarge-bold',
      });
    });
  });

  describe('createGlobalColorsObject', () => {
    it('should create global colors object for SCSS', () => {
      const colorKeys = ['$action-colors', '$background-colors'];
      const result = createGlobalColorsObject(colorKeys, scssFormat);

      expect(result).toEqual({
        action: '$action-colors',
        background: '$background-colors',
      });
    });

    it('should create global colors object for JS', () => {
      const colorKeys = ['actionColors', 'backgroundColors'];
      const result = createGlobalColorsObject(colorKeys, tsFormat);

      expect(result).toEqual({
        action: 'actionColors',
        background: 'backgroundColors',
      });
    });

    it('should handle empty array', () => {
      const result = createGlobalColorsObject([], scssFormat);

      expect(result).toEqual({});
    });
  });

  describe('createGlobalTypographyObject', () => {
    it('should create global typography object', () => {
      const typographyKeys = ['$heading-xlarge-bold', '$heading-large-bold'];
      const result = createGlobalTypographyObject(typographyKeys);

      expect(result).toEqual({
        'heading-xlarge-bold': '$heading-xlarge-bold',
        'heading-large-bold': '$heading-large-bold',
      });
    });

    it('should handle empty array', () => {
      const result = createGlobalTypographyObject([]);

      expect(result).toEqual({});
    });
  });

  describe('addGlobalColorsToStylesObject', () => {
    it('should add global colors object when color keys exist (SCSS)', () => {
      const stylesObject: StylesObjectType = {
        '$action-colors': { button: { primary: '$action-button-primary' } } as StylesObjectType,
        '$background-colors': { primary: '$background-primary' } as StylesObjectType,
        '$other-token': 'value',
      };

      const result = addGlobalColorsToStylesObject(stylesObject, scssFormat);

      expect(result).toHaveProperty('$colors');
      // eslint-disable-next-line dot-notation -- $colors contains special character
      expect(result['$colors']).toEqual({
        action: '$action-colors',
        background: '$background-colors',
      });
      expect(result).toHaveProperty('$other-token');
    });

    it('should add global colors object when color keys exist (JS)', () => {
      const stylesObject: StylesObjectType = {
        actionColors: { button: { primary: 'actionButtonPrimary' } } as StylesObjectType,
        backgroundColors: { primary: 'backgroundPrimary' } as StylesObjectType,
        otherToken: 'value',
      };

      const result = addGlobalColorsToStylesObject(stylesObject, tsFormat);

      expect(result).toHaveProperty('colors');
      expect(result.colors).toEqual({
        action: 'actionColors',
        background: 'backgroundColors',
      });
      expect(result).toHaveProperty('otherToken');
    });

    it('should not add global colors object when no color keys exist', () => {
      const stylesObject: StylesObjectType = {
        '$other-token': 'value',
        '$another-token': 'another-value',
      };

      const result = addGlobalColorsToStylesObject(stylesObject, scssFormat);

      expect(result).not.toHaveProperty('$colors');
      expect(result).toEqual(stylesObject);
    });

    it('should handle empty styles object', () => {
      const stylesObject: StylesObjectType = {};

      const result = addGlobalColorsToStylesObject(stylesObject, scssFormat);

      expect(result).not.toHaveProperty('$colors');
      expect(result).toEqual({});
    });
  });

  describe('addGlobalTypographyToStylesObject', () => {
    const typographyValue = typographyStyleLeaf({
      fontFamily: "'Inter', sans-serif",
      fontSize: '16px',
      fontStyle: 'normal',
      fontWeight: 400,
    });

    it('should add global typography object when typography keys exist (SCSS)', () => {
      const stylesObject: StylesObjectType = {
        '$heading-xlarge-bold': { mobile: typographyValue } as StylesObjectType,
        '$body-large': { mobile: typographyValue } as StylesObjectType,
        '$other-token': 'value',
      };

      const result = addGlobalTypographyToStylesObject(stylesObject, scssFormat);

      expect(result).toHaveProperty('$styles');

      // eslint-disable-next-line dot-notation -- $styles contains special character
      const stylesObj = result['$styles'] as { [key: string]: unknown } & { moveToTheEnd?: string };

      expect(stylesObj).toEqual({
        'heading-xlarge-bold': '$heading-xlarge-bold',
        'body-large': '$body-large',
        moveToTheEnd: 'true',
      });
      expect(result).toHaveProperty('$other-token');
    });

    it('should add global typography object when typography keys exist (JS)', () => {
      const stylesObject: StylesObjectType = {
        headingXlargeBold: { mobile: typographyValue } as StylesObjectType,
        bodyLarge: { mobile: typographyValue } as StylesObjectType,
        otherToken: 'value',
      };

      const result = addGlobalTypographyToStylesObject(stylesObject, tsFormat);

      expect(result).toHaveProperty('styles');

      const stylesObj = result.styles as { [key: string]: unknown } & { moveToTheEnd?: string };

      expect(stylesObj).toEqual({
        headingXlargeBold: 'headingXlargeBold',
        bodyLarge: 'bodyLarge',
        moveToTheEnd: 'true',
      });
      expect(result).toHaveProperty('otherToken');
    });

    it('should not add global typography object when no typography keys exist', () => {
      const stylesObject: StylesObjectType = {
        '$other-token': 'value',
        '$another-token': 'another-value',
      };

      const result = addGlobalTypographyToStylesObject(stylesObject, scssFormat);

      expect(result).not.toHaveProperty('$styles');
      expect(result).toEqual(stylesObject);
    });

    it('should handle empty styles object', () => {
      const stylesObject: StylesObjectType = {};

      const result = addGlobalTypographyToStylesObject(stylesObject, scssFormat);

      expect(result).not.toHaveProperty('$styles');
      expect(result).toEqual({});
    });

    it('should match keys by typography declaration regardless of group name', () => {
      const stylesObject: StylesObjectType = {
        '$heading-xlarge-bold': { mobile: typographyValue } as StylesObjectType,
        $caption: { mobile: typographyValue } as StylesObjectType,
        '$other-token': 'value',
        '$not-typography': 'value',
      };

      const result = addGlobalTypographyToStylesObject(stylesObject, scssFormat);

      expect(result).toHaveProperty('$styles');

      // eslint-disable-next-line dot-notation -- $styles contains special character
      const stylesObj = result['$styles'] as { [key: string]: unknown };

      expect(stylesObj).toHaveProperty('heading-xlarge-bold');
      expect(stylesObj).toHaveProperty('caption');
      expect(stylesObj).not.toHaveProperty('other-token');
      expect(stylesObj).not.toHaveProperty('not-typography');
    });
  });
});
