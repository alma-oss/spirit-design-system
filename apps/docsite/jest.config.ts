/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit',
  moduleNameMapper: {
    '^@local/(.*)': '<rootDir>/src/$1',
    '^@alma-oss/spirit-design-tokens$': '<rootDir>/../../packages/design-tokens/src/js',
    // CI does not build web-react before the unit tests, so component tests render it from source.
    '^@alma-oss/spirit-web-react$': '<rootDir>/../../packages/web-react/src',
  },
};

export default config;
