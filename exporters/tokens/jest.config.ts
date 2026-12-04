/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-config$': '<rootDir>/../config/src/index.ts',
    '^@alma-oss/spirit-exporter-github$': '<rootDir>/../github/src/index.ts',
    '^octokit$': '<rootDir>/../github/src/__fixtures__/octokit.ts',
  },
};

export default config;
