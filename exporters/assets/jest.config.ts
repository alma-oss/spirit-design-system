/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coveragePathIgnorePatterns: [
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
    'bin',
    'constants.ts',
    '__fixtures__',
    '__tests__',
    '\\.test\\.ts$',
  ],
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-shared/config$': '<rootDir>/../shared/src/config/index.ts',
    '^@alma-oss/spirit-exporter-shared/github$': '<rootDir>/../shared/src/github/index.ts',
    '^octokit$': '<rootDir>/../shared/src/github/__fixtures__/octokit.ts',
  },
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },
};

export default config;
