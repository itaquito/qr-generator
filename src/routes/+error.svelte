<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} | QR Code Generator</title>
</svelte:head>

<div class="px-4 py-6 sm:px-6 lg:px-12">
  <div class="space-y-2 rounded-sm bg-white p-4 shadow-sm">
    <h2 class="text-xl font-bold text-primary">{page.status}</h2>
    <p>{page.error?.message}</p>
    <a href="/" class="font-bold text-primary underline">
      Go back to the generator
    </a>
  </div>
</div>
