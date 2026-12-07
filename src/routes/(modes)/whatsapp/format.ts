export interface WhatsAppValues {
  phone: string;
  message: string;
}

/**
 * Builds a `wa.me` click-to-chat link, or an empty string if both fields are
 * empty. Without a number, WhatsApp asks who to send the message to.
 *
 * wa.me wants the full international number as bare digits, so formatting and
 * any `+` or `00` international prefix are stripped.
 */
export function format({ phone, message }: WhatsAppValues) {
  const number = phone.replace(/\D/g, '').replace(/^0+/, '');
  if (number === '' && message === '') return '';

  const query = message === '' ? '' : `?text=${encodeURIComponent(message)}`;

  return `https://wa.me/${number}${query}`;
}
