import { describe, expect, it } from 'vitest';

import { format } from './format.ts';

describe('sms format', () => {
  it('needs a number', () => {
    expect(format({ phone: '', message: 'Hello' })).toBe('');
    expect(format({ phone: '( )', message: 'Hello' })).toBe('');
  });

  it('builds an SMSTO payload with a normalized number', () => {
    expect(format({ phone: '+1 (555) 123-4567', message: 'Hello' })).toBe(
      'SMSTO:+15551234567:Hello'
    );
  });

  it('keeps the separator when there is no message', () => {
    expect(format({ phone: '5551234567', message: '' })).toBe(
      'SMSTO:5551234567:'
    );
  });

  it('does not escape the message', () => {
    const message = 'Meet at 10:30; bring snacks, \\o/\nBye';
    expect(format({ phone: '5551234567', message })).toBe(
      `SMSTO:5551234567:${message}`
    );
  });
});
