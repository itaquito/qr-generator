import { describe, expect, it } from 'vitest';

import { format } from './format.ts';

describe('email format', () => {
  it('needs a recipient', () => {
    expect(format({ email: '', subject: 'Hi', body: 'Hello' })).toBe('');
  });

  it('builds a MATMSG payload', () => {
    expect(
      format({ email: 'jane@example.com', subject: 'Hi', body: 'Hello!' })
    ).toBe('MATMSG:TO:jane@example.com;SUB:Hi;BODY:Hello!;;');
  });

  it('keeps empty subject and body fields', () => {
    expect(format({ email: 'jane@example.com', subject: '', body: '' })).toBe(
      'MATMSG:TO:jane@example.com;SUB:;BODY:;;'
    );
  });

  it('escapes special characters in every field', () => {
    expect(
      format({
        email: 'jane@example.com',
        subject: 'Re: lunch; Mon, Tue',
        body: 'C:\\files',
      })
    ).toBe(
      'MATMSG:TO:jane@example.com;SUB:Re\\: lunch\\; Mon\\, Tue;BODY:C\\:\\\\files;;'
    );
  });

  it('keeps line breaks in the body', () => {
    expect(
      format({ email: 'jane@example.com', subject: '', body: 'Hi\nBye' })
    ).toBe('MATMSG:TO:jane@example.com;SUB:;BODY:Hi\nBye;;');
  });
});
