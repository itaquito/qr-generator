import type { ModeConfig } from '#lib/modes.ts';

import { Mail } from '@lucide/svelte';

export default {
  name: 'Email',
  href: '/email',
  description: 'Sends a predefined email after scanning.',
  icon: Mail,
} satisfies ModeConfig;
