import { normalizePhone } from '#lib/qr/phone.ts';

/** Builds a `tel:` URI, or an empty string if there is no number. */
export function format(phone: string) {
  const number = normalizePhone(phone);
  if (number === '') return '';

  return `tel:${number}`;
}
