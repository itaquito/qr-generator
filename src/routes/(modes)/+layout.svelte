<script lang="ts">
  import { page } from '$app/state';

  import NavBar from '#lib/components/layout/NavBar.svelte';
  import ColorParameter from '#lib/components/parameters/ColorParameter.svelte';
  import ErrorCorrectionParameter from '#lib/components/parameters/ErrorCorrectionParameter.svelte';
  import SizeParameter from '#lib/components/parameters/SizeParameter.svelte';
  import QRPreview from '#lib/components/qr/QRPreview.svelte';
  import Panel from '#lib/components/ui/Panel.svelte';
  import { findMode, MODES } from '#lib/modes.ts';

  let { children } = $props();

  const mode = $derived(findMode(page.url.pathname) ?? MODES[0]);
</script>

<svelte:head>
  <title>{mode.name} QR Code Generator</title>
  <meta
    name="description"
    content="Free {mode.name} QR code generator. {mode.description} No ads, no trackers, open source and everything runs on your browser."
  />
  <link rel="canonical" href="https://qr.itaqui.to{mode.href}" />
</svelte:head>

<!--
  Mobile: navigation, form, preview, settings (stacked).
  Desktop: sticky navigation | form + settings | sticky preview.
-->
<div
  class="grid grid-cols-1 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-start lg:px-12"
>
  <NavBar class="lg:sticky lg:top-4 lg:row-span-2" />

  <Panel
    level="h2"
    title={mode.name}
    description={mode.description}
    icon={mode.icon}
  >
    <div class="space-y-4">
      {@render children()}
    </div>
  </Panel>

  <QRPreview
    class="lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-stretch"
  />

  <div class="space-y-4 lg:col-start-2">
    <SizeParameter />
    <ColorParameter />
    <ErrorCorrectionParameter />
  </div>
</div>
