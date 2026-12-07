import type { ModeConfig } from '#lib/modes.ts';

import { Phone } from '@lucide/svelte';

export default {
  name: 'Phone',
  href: '/phone',
  description: 'Calls a phone number after scanning.',
  icon: Phone,
} satisfies ModeConfig;
