<script lang="ts">
  import { onMount } from 'svelte';

  import Button from '../ui/Button.svelte';
  import { loadQRCode, renderToCanvas, renderToSVG } from '../../qr/render.ts';
  import { qr } from '../../qr/state.svelte.ts';

  let { class: className }: { class?: string } = $props();

  let canvas = $state<HTMLCanvasElement>();
  let error = $state('');

  const canDownload = $derived(qr.content !== '' && error === '');

  // Warm up the QR library once the browser is idle, so the first keystroke
  // renders instantly without the library blocking the initial page load.
  onMount(() => {
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => loadQRCode());
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(() => loadQRCode(), 1000);
    return () => clearTimeout(id);
  });

  $effect(() => {
    const content = qr.content;
    const parameters = $state.snapshot(qr.parameters);
    if (!canvas || content === '') return;

    let stale = false;
    renderToCanvas(canvas, content, parameters)
      .then(() => {
        if (!stale) error = '';
      })
      .catch((e: unknown) => {
        if (!stale) error = e instanceof Error ? e.message : String(e);
      });

    return () => {
      stale = true;
    };
  });

  function download(href: string, extension: 'png' | 'svg') {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.download = `qrcode_${Date.now()}.${extension}`;
    anchor.click();
  }

  function downloadPNG() {
    if (!canvas || !canDownload) return;
    download(canvas.toDataURL('image/png'), 'png');
  }

  async function downloadSVG() {
    if (!canDownload) return;
    const svg = await renderToSVG(qr.content, $state.snapshot(qr.parameters));
    download(`data:image/svg+xml,${encodeURIComponent(svg)}`, 'svg');
  }
</script>

<aside class={['lg:w-64', className]}>
  <div class="space-y-4 rounded-sm bg-white p-2 shadow-sm lg:sticky lg:top-4">
    <div
      class="flex min-h-29 items-center justify-center rounded-sm border-4 border-primary"
      aria-live="polite"
    >
      {#if qr.content !== ''}
        <canvas
          bind:this={canvas}
          title="Preview of the QR code"
          class={['block h-auto! max-w-full', error && 'hidden']}
        ></canvas>
      {/if}

      {#if qr.content === ''}
        <p class="p-2 text-center font-bold text-primary">
          Your QR code will appear here
        </p>
      {:else if error}
        <p class="p-2 text-center font-bold text-red-600">{error}</p>
      {/if}
    </div>

    <div class="flex flex-col gap-4">
      <Button class="w-full" disabled={!canDownload} onclick={downloadPNG}>
        Download as PNG
      </Button>
      <Button class="w-full" disabled={!canDownload} onclick={downloadSVG}>
        Download as SVG
      </Button>
    </div>
  </div>
</aside>
