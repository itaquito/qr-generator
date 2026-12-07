import type { ModeConfig } from '#lib/modes.ts';

import { Calendar } from '@lucide/svelte';

export default {
  name: 'Calendar',
  href: '/calendar',
  description: 'Adds an event to the calendar after scanning.',
  icon: Calendar,
} satisfies ModeConfig;
