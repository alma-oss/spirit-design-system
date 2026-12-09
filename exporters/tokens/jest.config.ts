/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  // Override the shared `/figma/` and `.*.figma.*` ignores (meant for Code Connect) so `src/adapters/figma` is covered.
  coveragePathIgnorePatterns: [
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
    '__fixtures__',
    '__testfixtures__',
    '__tests__',
    '\\.test\\.ts$',
    'bin',
  ],
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-shared/config$': '<rootDir>/../shared/src/config/index.ts',
    '^@alma-oss/spirit-exporter-shared/github$': '<rootDir>/../shared/src/github/index.ts',
    '^octokit$': '<rootDir>/../shared/src/github/__fixtures__/octokit.ts',
  },
};

export default config;
