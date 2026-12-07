import type { ModeConfig } from '#lib/modes.ts';

import { Type } from '@lucide/svelte';

export default {
  name: 'Text',
  href: '/text',
  description: 'Displays a plain text after scanning.',
  icon: Type,
} satisfies ModeConfig;
