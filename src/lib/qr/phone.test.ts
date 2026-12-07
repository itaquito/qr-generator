import { describe, expect, it } from 'vitest';

import { normalizePhone } from './phone.ts';

describe('normalizePhone', () => {
  it.each([
    ['+1 (555) 123-4567', '+15551234567'],
    ['555.123.4567', '5551234567'],
    ['+44 20 7946 0958', '+442079460958'],
    ['\t555 123\n4567 ', '5551234567'],
  ])('strips formatting from %j', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });

  it('keeps the * and # used in service codes', () => {
    expect(normalizePhone('*#06#')).toBe('*#06#');
    expect(normalizePhone('*99# ')).toBe('*99#');
  });

  it('drops letters and other symbols', () => {
    expect(normalizePhone('1-800-FLOWERS')).toBe('1800');
    expect(normalizePhone('555-1234 ext. 9')).toBe('55512349');
  });

  it('leaves an already normalized number unchanged', () => {
    expect(normalizePhone('+15551234567')).toBe('+15551234567');
  });

  it('returns an empty string when there is nothing to keep', () => {
    expect(normalizePhone('')).toBe('');
    expect(normalizePhone(' ()-. ')).toBe('');
  });
});
