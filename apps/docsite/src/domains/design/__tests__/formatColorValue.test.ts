import { formatColorValue } from '../formatColorValue';

describe('formatColorValue', () => {
  it.each([
    ['#7847ff', { label: '#7847FF', hasOpacity: false }],
    ['rgba(26,27,27,0.15)', { label: '(15%) #1A1B1B', hasOpacity: true }],
    ['rgba(255, 255, 255, 0.5)', { label: '(50%) #FFFFFF', hasOpacity: true }],
    ['rgba(26,27,27,0)', { label: '(0%) #1A1B1B', hasOpacity: true }],
    ['#fff0', { label: '(0%) #FFFFFF', hasOpacity: true }],
    ['#1a1b1b80', { label: '(50%) #1A1B1B', hasOpacity: true }],
    ['#666', { label: '#666666', hasOpacity: false }],
    ['rgb(26,27,27)', { label: '#1A1B1B', hasOpacity: false }],
    ['transparent', { label: 'transparent', hasOpacity: false }],
  ])('should format %s', (value, expected) => {
    expect(formatColorValue(value)).toEqual(expected);
  });
});
