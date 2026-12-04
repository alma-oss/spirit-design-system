/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coveragePathIgnorePatterns: [
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
    'bin',
    '__fixtures__',
    '__tests__',
    '\\.test\\.ts$',
  ],
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-shared/config$': '<rootDir>/../shared/src/config/index.ts',
    '^octokit$': '<rootDir>/src/__fixtures__/octokit.ts',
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
