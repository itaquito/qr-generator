import type { ModeConfig } from '#lib/modes.ts';

import { Link } from '@lucide/svelte';

export default {
  name: 'URL',
  href: '/url',
  // The optional `[[mode=url]]` segment also serves this page at the root.
  aliases: ['/'],
  description: 'Opens the URL after scanning.',
  icon: Link,
} satisfies ModeConfig;
