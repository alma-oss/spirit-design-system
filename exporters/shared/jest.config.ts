/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coveragePathIgnorePatterns: ['<rootDir>/node_modules/', '__fixtures__', 'constants.ts', '__tests__', '\\.test\\.ts$'],
  moduleNameMapper: {
    '^octokit$': '<rootDir>/src/github/__fixtures__/octokit.ts',
  },
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 90,
      lines: 85,
    },
  },
};

export default config;
