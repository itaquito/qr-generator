import { describe, expect, it } from 'vitest';

import { format } from './format.ts';

describe('whatsapp format', () => {
  it('needs a number or a message', () => {
    expect(format({ phone: '', message: '' })).toBe('');
  });

  it.each([
    ['+52 1 55 1234 5678', 'https://wa.me/5215512345678'],
    ['0052 1 55 1234 5678', 'https://wa.me/5215512345678'],
    ['(555) 123-4567', 'https://wa.me/5551234567'],
  ])('turns the number %j into %j', (phone, expected) => {
    expect(format({ phone, message: '' })).toBe(expected);
  });

  it('adds the message as an encoded text parameter', () => {
    expect(format({ phone: '+15551234567', message: 'Hello world' })).toBe(
      'https://wa.me/15551234567?text=Hello%20world'
    );
  });

  it('encodes characters that are special in URLs', () => {
    expect(format({ phone: '15551234567', message: 'Hi & bye? #1\n🎉' })).toBe(
      'https://wa.me/15551234567?text=Hi%20%26%20bye%3F%20%231%0A%F0%9F%8E%89'
    );
  });

  it('works without a number, so WhatsApp asks for the recipient', () => {
    expect(format({ phone: '', message: 'Hello' })).toBe(
      'https://wa.me/?text=Hello'
    );
  });
});
