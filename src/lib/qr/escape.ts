/** Escapes characters with special meaning in MECARD / MATMSG fields. */
export const escapeMeCard = (value: string) =>
  value.replace(/[\\;,:]/g, '\\$&');
