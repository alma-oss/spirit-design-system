/** @jest-config-loader ts-node */

const config = {
  preset: 'jest-config-spirit/node',
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 90,
      lines: 85,
    },
  },
};

export default config;
