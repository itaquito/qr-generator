/**
 * Strips visual formatting from a phone number, keeping digits, `+`, `*` and
 * `#`. `+1 (555) 123-4567` becomes `+15551234567`.
 */
export const normalizePhone = (value: string) => value.replace(/[^\d+*#]/g, '');
