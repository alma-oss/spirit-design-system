import { loadAnatomy } from '../loadAnatomy';

const mockAnatomy = {
  label: 'Valid anatomy',
  definition: { id: 'valid', component: 'Valid', parts: [{ id: 'a', label: 'A', target: { selector: '.a' } }] },
  example: 'example',
};

jest.mock(
  '@alma-oss/spirit-web-react/components/Valid/docs/anatomy',
  () => ({ __esModule: true, default: mockAnatomy }),
  { virtual: true },
);
jest.mock(
  '@alma-oss/spirit-web-react/components/Broken/docs/anatomy',
  () => {
    throw new Error('Broken file');
  },
  { virtual: true },
);

describe('loadAnatomy', () => {
  it('should return the anatomy of a component', async () => {
    await expect(loadAnatomy('Valid')).resolves.toEqual(mockAnatomy);
  });

  it('should return null when the component has no anatomy file', async () => {
    await expect(loadAnatomy('Nonexistent')).resolves.toBeNull();
  });

  it('should rethrow any other error', async () => {
    await expect(loadAnatomy('Broken')).rejects.toThrow('Broken file');
  });
});
