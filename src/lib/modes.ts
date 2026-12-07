import type { LucideIcon } from '@lucide/svelte';

import url from '../routes/(modes)/[[mode=url]]/route.ts';
import calendar from '../routes/(modes)/calendar/route.ts';
import contact from '../routes/(modes)/contact/route.ts';
import email from '../routes/(modes)/email/route.ts';
import phone from '../routes/(modes)/phone/route.ts';
import sms from '../routes/(modes)/sms/route.ts';
import text from '../routes/(modes)/text/route.ts';
import whatsapp from '../routes/(modes)/whatsapp/route.ts';
import wifi from '../routes/(modes)/wifi/route.ts';

/**
 * What each QR mode route declares about itself, in a `route.ts` file next to
 * its `+page.svelte`. SvelteKit ignores files without a `+` prefix.
 */
export interface ModeConfig {
  name: string;
  /** Canonical path; used for links and the canonical URL. */
  href: string;
  /** Other paths that render the same page. */
  aliases?: string[];
  description: string;
  icon: LucideIcon;
}

/** Every QR code type, in navigation order. */
export const MODES: ModeConfig[] = [
  url,
  text,
  email,
  phone,
  sms,
  whatsapp,
  wifi,
  contact,
  calendar,
];

/** The mode served at `pathname`, matching its canonical path or an alias. */
export function findMode(pathname: string): ModeConfig | undefined {
  return MODES.find(
    (mode) => mode.href === pathname || mode.aliases?.includes(pathname)
  );
}
