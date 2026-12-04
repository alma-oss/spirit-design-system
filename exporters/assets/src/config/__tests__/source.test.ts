import { parseSpiritConfigSource } from '../source';

const expectedConfig = {
  assets: {
    fileKey: 'figma-file',
    targets: [{ assets: ['icons'], brand: 'Spirit', out: 'svg' }],
  },
};

describe('parseSpiritConfigSource', () => {
  it('should re-export the shared Spirit config parser', () => {
    expect(parseSpiritConfigSource('/repo/spirit.config.json', JSON.stringify(expectedConfig))).toEqual(expectedConfig);
  });
});
