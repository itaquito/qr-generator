import { normalizePhone } from '#lib/qr/phone.ts';

export interface SMSValues {
  phone: string;
  message: string;
}

/**
 * Builds an SMSTO payload, or an empty string if there is no number. The
 * message needs no escaping: scanners treat everything after the number's
 * colon as the body.
 */
export function format({ phone, message }: SMSValues) {
  const number = normalizePhone(phone);
  if (number === '') return '';

  return `SMSTO:${number}:${message}`;
}
