import type { ModeConfig } from '#lib/modes.ts';

import { Contact } from '@lucide/svelte';

export default {
  name: 'Contact',
  href: '/contact',
  description: 'Shows your contact details after scanning.',
  icon: Contact,
} satisfies ModeConfig;
