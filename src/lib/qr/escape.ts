/** Escapes characters with special meaning in MECARD / MATMSG fields. */
export const escapeMeCard = (value: string) =>
  value.replace(/[\\;,:]/g, '\\$&');

/**
 * Escapes a TEXT value in iCalendar (RFC 5545) and vCard (RFC 6350) content
 * lines, where backslashes, semicolons, commas and newlines are special.
 */
export const escapeVText = (value: string) =>
  value.replace(/[\\;,]/g, '\\$&').replace(/\r\n?|\n/g, '\\n');
