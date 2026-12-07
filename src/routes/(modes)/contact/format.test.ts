import { describe, expect, it } from 'vitest';

import { type ContactValues, format } from './format.ts';

const contact = (values: Partial<ContactValues>): ContactValues => ({
  firstName: 'John',
  lastName: 'Smith',
  organization: '',
  title: '',
  address: '',
  phone: '',
  email: '',
  website: '',
  note: '',
  ...values,
});

/** The vCard's content lines, which must be separated by CRLF. */
const lines = (payload: string) => payload.split('\r\n');

describe('contact format', () => {
  it('builds a minimal vCard 3.0 from the name', () => {
    expect(format(contact({}))).toBe(
      'BEGIN:VCARD\r\n' +
        'VERSION:3.0\r\n' +
        'N:Smith;John;;;\r\n' +
        'FN:John Smith\r\n' +
        'END:VCARD'
    );
  });

  describe('name', () => {
    it('needs a first or last name', () => {
      expect(format(contact({ firstName: '', lastName: '' }))).toBe('');
      expect(format(contact({ firstName: '  ', lastName: '\t' }))).toBe('');
    });

    it('works with only a first name', () => {
      const payload = format(contact({ lastName: '' }));
      expect(lines(payload)).toEqual(
        expect.arrayContaining(['N:;John;;;', 'FN:John'])
      );
    });

    it('works with only a last name', () => {
      const payload = format(contact({ firstName: '' }));
      expect(lines(payload)).toEqual(
        expect.arrayContaining(['N:Smith;;;;', 'FN:Smith'])
      );
    });

    it('trims the names', () => {
      const payload = format(contact({ firstName: ' John ', lastName: ' ' }));
      expect(lines(payload)).toEqual(
        expect.arrayContaining(['N:;John;;;', 'FN:John'])
      );
    });

    it('escapes the names', () => {
      const payload = format(contact({ lastName: 'Smith, Jr.' }));
      expect(lines(payload)).toEqual(
        expect.arrayContaining([
          'N:Smith\\, Jr.;John;;;',
          'FN:John Smith\\, Jr.',
        ])
      );
    });
  });

  it('adds every optional field, in order, before END', () => {
    const payload = format(
      contact({
        organization: 'Acme',
        title: 'Engineer',
        address: '1 Main St',
        phone: '+1 555 123 4567',
        email: 'john@example.com',
        website: 'https://example.com',
        note: 'Met at the conference',
      })
    );

    expect(lines(payload).slice(4)).toEqual([
      'ORG:Acme',
      'TITLE:Engineer',
      'ADR:;;1 Main St;;;;',
      'TEL:+1 555 123 4567',
      'EMAIL:john@example.com',
      'URL:https://example.com',
      'NOTE:Met at the conference',
      'END:VCARD',
    ]);
  });

  it('escapes text fields, including the address inside ADR', () => {
    const payload = format(
      contact({
        organization: 'Smith, Inc.',
        address: '1 Main St; Apt 4, Springfield',
        note: 'Line 1\nLine 2',
      })
    );

    expect(lines(payload)).toEqual(
      expect.arrayContaining([
        'ORG:Smith\\, Inc.',
        'ADR:;;1 Main St\\; Apt 4\\, Springfield;;;;',
        'NOTE:Line 1\\nLine 2',
      ])
    );
  });

  describe('website', () => {
    it.each([
      ['example.com', 'https://example.com'],
      ['www.example.com/a,b', 'https://www.example.com/a,b'],
      ['  example.com  ', 'https://example.com'],
      ['http://example.com', 'http://example.com'],
      ['HTTPS://EXAMPLE.COM', 'HTTPS://EXAMPLE.COM'],
      ['ftp://files.example.com', 'ftp://files.example.com'],
    ])('turns %j into %j', (website, expected) => {
      expect(lines(format(contact({ website })))).toContain(`URL:${expected}`);
    });

    it('is left out when only whitespace', () => {
      expect(format(contact({ website: '   ' }))).not.toContain('URL');
    });
  });
});
