import { describe, expect, it } from 'vitest';

import { escapeMeCard, escapeVText } from './escape.ts';

describe('escapeMeCard', () => {
  it.each([
    ['\\', '\\\\'],
    [';', '\\;'],
    [',', '\\,'],
    [':', '\\:'],
  ])('escapes %j', (input, expected) => {
    expect(escapeMeCard(input)).toBe(expected);
  });

  it('escapes every special character in a value', () => {
    expect(escapeMeCard('Re: lunch; Mon, Tue')).toBe(
      'Re\\: lunch\\; Mon\\, Tue'
    );
    expect(escapeMeCard(';;')).toBe('\\;\\;');
  });

  it('escapes existing backslashes only once', () => {
    expect(escapeMeCard('C:\\path')).toBe('C\\:\\\\path');
    expect(escapeMeCard('\\;')).toBe('\\\\\\;');
  });

  it('leaves other characters unchanged', () => {
    const plain = 'hello world! user@example.com "quoted" ñ 🎉\n';
    expect(escapeMeCard(plain)).toBe(plain);
  });
});

describe('escapeVText', () => {
  it.each([
    ['\\', '\\\\'],
    [';', '\\;'],
    [',', '\\,'],
  ])('escapes %j', (input, expected) => {
    expect(escapeVText(input)).toBe(expected);
  });

  it('does not escape colons, which are allowed in TEXT values', () => {
    expect(escapeVText('Meeting at 10:30')).toBe('Meeting at 10:30');
  });

  it('turns LF, CRLF and lone CR line breaks into \\n', () => {
    expect(escapeVText('line 1\nline 2')).toBe('line 1\\nline 2');
    expect(escapeVText('line 1\r\nline 2')).toBe('line 1\\nline 2');
    expect(escapeVText('line 1\rline 2')).toBe('line 1\\nline 2');
  });

  it('keeps every line break of a blank line', () => {
    expect(escapeVText('a\n\nb')).toBe('a\\n\\nb');
    expect(escapeVText('a\r\n\r\nb')).toBe('a\\n\\nb');
    expect(escapeVText('a\r\rb')).toBe('a\\n\\nb');
    // A CR on its own followed by a CRLF is two line breaks, not one.
    expect(escapeVText('a\r\r\nb')).toBe('a\\n\\nb');
  });

  it('escapes existing backslashes only once', () => {
    expect(escapeVText('C:\\path\\n')).toBe('C:\\\\path\\\\n');
  });

  it('escapes a mixed value', () => {
    expect(escapeVText('Smith, John; Jr.\nApt 4\\B')).toBe(
      'Smith\\, John\\; Jr.\\nApt 4\\\\B'
    );
  });

  it('leaves other characters unchanged', () => {
    const plain = 'hello world! user@example.com "quoted" ñ 🎉';
    expect(escapeVText(plain)).toBe(plain);
  });
});
