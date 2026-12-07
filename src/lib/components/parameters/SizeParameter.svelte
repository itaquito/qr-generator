<script lang="ts">
  import { Maximize } from '@lucide/svelte';

  import NumberInput from '../ui/NumberInput.svelte';
  import Panel from '../ui/Panel.svelte';
  import { qr } from '../../qr/state.svelte.ts';
</script>

<Panel
  title="Size"
  description="Change the scale and margin of your QR code. The scale represents the amount of pixels each square of the QR code will take. The margin represents the amount of white space around the QR code."
  icon={Maximize}
>
  <div class="flex gap-4">
    <NumberInput
      class="w-20"
      label="Scale"
      min={1}
      max={20}
      bind:value={qr.parameters.scale}
    />
    <NumberInput
      class="w-20"
      label="Margin"
      min={1}
      max={20}
      bind:value={qr.parameters.margin}
    />
  </div>
</Panel>
