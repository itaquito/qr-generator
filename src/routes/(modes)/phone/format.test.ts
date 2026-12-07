import { describe, expect, it } from 'vitest';

import { format } from './format.ts';

describe('phone format', () => {
  it('needs a number', () => {
    expect(format('')).toBe('');
    expect(format(' ()-. ')).toBe('');
  });

  it.each([
    ['+1 (555) 123-4567', 'tel:+15551234567'],
    ['555.123.4567', 'tel:5551234567'],
    ['+15551234567', 'tel:+15551234567'],
  ])('turns %j into %j', (input, expected) => {
    expect(format(input)).toBe(expected);
  });

  it('percent-encodes # so it is not read as the start of a fragment', () => {
    expect(format('*#06#')).toBe('tel:*%2306%23');
    expect(format('555 1234 #2')).toBe('tel:5551234%232');
  });
});
