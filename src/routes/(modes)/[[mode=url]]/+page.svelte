<script lang="ts">
  import Input from '#lib/components/ui/Input.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  let url = $state('');

  syncContent(() => url);
</script>

<Input
  label="URL"
  type="url"
  inputmode="url"
  autocomplete="url"
  placeholder="Write your link here"
  bind:value={url}
/>
