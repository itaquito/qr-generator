<script lang="ts">
  import { Palette } from '@lucide/svelte';

  import ColorPicker from '../ui/ColorPicker.svelte';
  import Panel from '../ui/Panel.svelte';
  import { qr } from '../../qr/state.svelte.ts';
</script>

<Panel
  title="Color"
  description="Choose the dark and light colors of your code. Please note that using colors other than white and black might make your code harder to scan."
  icon={Palette}
>
  <div class="flex flex-wrap gap-4">
    <ColorPicker label="Light color" bind:value={qr.parameters.lightColor} />
    <ColorPicker label="Dark color" bind:value={qr.parameters.darkColor} />
  </div>
</Panel>
