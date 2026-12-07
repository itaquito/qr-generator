<script lang="ts">
  import type { ErrorCorrectionLevel } from '../../qr/state.svelte.ts';

  import { Bug } from '@lucide/svelte';

  import Panel from '../ui/Panel.svelte';
  import Select from '../ui/Select.svelte';
  import { qr } from '../../qr/state.svelte.ts';

  const LEVELS: { value: ErrorCorrectionLevel; label: string }[] = [
    { value: 'low', label: 'Low (~7%)' },
    { value: 'medium', label: 'Medium (~15%)' },
    { value: 'quartile', label: 'Quartile (~25%)' },
    { value: 'high', label: 'High (~30%)' },
  ];
</script>

<Panel
  title="Error Correction Level"
  description="Error correction capability allows to successfully scan a QR Code even if the symbol is dirty or damaged. The percentage indicates the maximum amount of damaged surface after which the symbol becomes unreadable."
  icon={Bug}
>
  <Select
    label="Level"
    options={LEVELS}
    bind:value={qr.parameters.errorCorrectionLevel}
  />
</Panel>
