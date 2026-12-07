import type { ModeConfig } from '#lib/modes.ts';

import { MessageSquare } from '@lucide/svelte';

export default {
  name: 'SMS',
  href: '/sms',
  description: 'Sends a predefined text message after scanning.',
  icon: MessageSquare,
} satisfies ModeConfig;
