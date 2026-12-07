import type { ModeConfig } from '#lib/modes.ts';

import { MessageCircle } from '@lucide/svelte';

export default {
  name: 'WhatsApp',
  href: '/whatsapp',
  description:
    'Opens a WhatsApp chat with a predefined message after scanning.',
  icon: MessageCircle,
} satisfies ModeConfig;
