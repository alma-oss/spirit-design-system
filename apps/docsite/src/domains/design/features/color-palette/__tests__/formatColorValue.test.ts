import { formatColorValue } from '../formatColorValue';

describe('formatColorValue', () => {
  it.each([
    ['#7847ff', { label: '#7847FF', copyValue: '#7847FF', hasOpacity: false }],
    ['rgba(26,27,27,0.15)', { label: '#1A1B1B (15%)', copyValue: '#1A1B1B26', hasOpacity: true }],
    ['rgba(255, 255, 255, 0.5)', { label: '#FFFFFF (50%)', copyValue: '#FFFFFF80', hasOpacity: true }],
    ['rgba(26,27,27,0)', { label: '#1A1B1B (0%)', copyValue: '#1A1B1B00', hasOpacity: true }],
    ['rgb(26,27,27)', { label: '#1A1B1B', copyValue: '#1A1B1B', hasOpacity: false }],
    ['transparent', { label: 'transparent', copyValue: 'transparent', hasOpacity: false }],
  ])('should format %s', (value, expected) => {
    expect(formatColorValue(value)).toEqual(expected);
  });
});
