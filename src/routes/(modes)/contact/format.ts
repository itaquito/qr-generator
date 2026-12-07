import { escapeVText } from '#lib/qr/escape.ts';

export interface ContactValues {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  note: string;
}

/** Adds `https://` to URLs without a scheme, so contact apps link them. */
const withScheme = (url: string) =>
  /^[a-z][a-z\d+.-]*:\/\//i.test(url) ? url : `https://${url}`;

/** Builds a vCard 3.0 payload, or an empty string if there is no name. */
export function format(values: ContactValues) {
  const firstName = values.firstName.trim();
  const lastName = values.lastName.trim();
  const fullName = [firstName, lastName].filter(Boolean).join(' ');
  if (fullName === '') return '';

  // N is "family;given;additional;prefixes;suffixes".
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVText(lastName)};${escapeVText(firstName)};;;`,
    `FN:${escapeVText(fullName)}`,
  ];

  // ADR is "PO box;extended;street;city;region;postal code;country". The
  // free-form address goes in the street component.
  const fields: [string, string, (value: string) => string][] = [
    ['ORG', values.organization, escapeVText],
    ['TITLE', values.title, escapeVText],
    ['ADR', values.address, (value) => `;;${escapeVText(value)};;;;`],
    ['TEL', values.phone, escapeVText],
    ['EMAIL', values.email, escapeVText],
    // URL is a URI, not TEXT, so it is not backslash-escaped.
    ['URL', values.website.trim(), withScheme],
    ['NOTE', values.note, escapeVText],
  ];

  for (const [key, value, encode] of fields) {
    if (value !== '') lines.push(`${key}:${encode(value)}`);
  }

  lines.push('END:VCARD');

  return lines.join('\r\n');
}
