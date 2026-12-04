/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },
};

export default config;
