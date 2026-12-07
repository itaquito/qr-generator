import type { ModeConfig } from '#lib/modes.ts';

import { Wifi } from '@lucide/svelte';

export default {
  name: 'WiFi',
  href: '/wifi',
  description: 'Allows people to connect to a WiFi network after scanning.',
  icon: Wifi,
} satisfies ModeConfig;
