/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coveragePathIgnorePatterns: [
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
    'bin',
    'config/paths.ts',
    'repository/paths.ts',
    'constants.ts',
    '__fixtures__',
    '__tests__',
    '\\.test\\.ts$',
  ],
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-config$': '<rootDir>/../config/src/index.ts',
    '^@alma-oss/spirit-exporter-github$': '<rootDir>/../github/src/index.ts',
    '^octokit$': '<rootDir>/../github/src/__fixtures__/octokit.ts',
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
