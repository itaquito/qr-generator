<script lang="ts">
  import { QrCode } from '@lucide/svelte';

  import GitHub from '../icons/GitHub.svelte';
</script>

<nav
  class="flex w-full items-center justify-between gap-4 bg-white px-4 py-4 shadow-sm sm:px-6 lg:px-12"
>
  <a href="/" class="flex items-center">
    <QrCode class="mr-2 size-12.5 shrink-0" aria-hidden="true" />
    <div>
      <h1 class="text-2xl font-bold text-primary sm:text-3xl">
        QR Code Generator
      </h1>
      <p class="text-sm sm:text-base">
        Free, simple, no ads, no trackers, open source and everything runs on
        your browser.
      </p>
    </div>
  </a>

  <a
    href="https://github.com/itaquito/qr-generator"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Source code on GitHub"
    class="shrink-0 transition-colors hover:text-primary"
  >
    <GitHub class="size-6.25" />
  </a>
</nav>
