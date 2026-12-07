import { normalizePhone } from '#lib/qr/phone.ts';

/**
 * Builds a `tel:` URI, or an empty string if there is no number. `#` would
 * start the URI's fragment, so it is percent-encoded as RFC 3966 requires.
 */
export function format(phone: string) {
  const number = normalizePhone(phone);
  if (number === '') return '';

  return `tel:${number.replaceAll('#', '%23')}`;
}
