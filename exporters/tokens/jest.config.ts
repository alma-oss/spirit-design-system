/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  moduleNameMapper: {
    '^@alma-oss/spirit-exporter-config$': '<rootDir>/../config/src/index.ts',
  },
};

export default config;
