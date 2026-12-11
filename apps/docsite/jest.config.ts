/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit',
  moduleNameMapper: {
    '^@local/(.*)': '<rootDir>/src/$1',
    '^@alma-oss/spirit-design-tokens$': '<rootDir>/../../packages/design-tokens/src/js',
  },
};

export default config;
