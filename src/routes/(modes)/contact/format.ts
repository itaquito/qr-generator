import { escapeMeCard } from '#lib/qr/escape.ts';

export interface ContactValues {
  name: string;
  organization: string;
  address: string;
  phone: string;
  email: string;
  note: string;
}

/** Builds a MECARD payload, or an empty string if there is no name. */
export function format(values: ContactValues) {
  if (values.name === '') return '';

  const fields: [string, string][] = [
    ['N', values.name],
    ['ORG', values.organization],
    ['ADR', values.address],
    ['TEL', values.phone],
    ['EMAIL', values.email],
    ['NOTE', values.note],
  ];

  const body = fields
    .filter(([, value]) => value !== '')
    .map(([key, value]) => `${key}:${escapeMeCard(value)};`)
    .join('');

  return `MECARD:${body};`;
}
