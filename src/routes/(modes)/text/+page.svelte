<script lang="ts">
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  let text = $state('');

  syncContent(() => text);
</script>

<TextArea
  label="Text"
  placeholder="Write your text content here"
  rows={4}
  bind:value={text}
/>
