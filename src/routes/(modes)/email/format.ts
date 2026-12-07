import { escapeMeCard } from '#lib/qr/escape.ts';

export interface EmailValues {
  email: string;
  subject: string;
  body: string;
}

/** Builds a MATMSG payload, or an empty string if there is no recipient. */
export function format({ email, subject, body }: EmailValues) {
  if (email === '') return '';

  return `MATMSG:TO:${escapeMeCard(email)};SUB:${escapeMeCard(subject)};BODY:${escapeMeCard(body)};;`;
}
