<script lang="ts">
  import type { WiFiEncryption, WiFiValues } from './format.ts';

  import Checkbox from '#lib/components/ui/Checkbox.svelte';
  import Input from '#lib/components/ui/Input.svelte';
  import Select from '#lib/components/ui/Select.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const ENCRYPTIONS: { value: WiFiEncryption; label: string }[] = [
    { value: 'WPA', label: 'WPA/WPA2/WPA3' },
    { value: 'WEP', label: 'WEP' },
    { value: 'nopass', label: 'No password' },
  ];

  const values = $state<WiFiValues>({
    ssid: '',
    password: '',
    encryption: 'WPA',
    hidden: false,
  });

  syncContent(() => format(values));
</script>

<Input
  label="SSID"
  autocomplete="off"
  placeholder="Write the name of your network here"
  bind:value={values.ssid}
/>

<Select
  label="Encryption"
  options={ENCRYPTIONS}
  bind:value={values.encryption}
/>

{#if values.encryption !== 'nopass'}
  <Input
    label="Password"
    autocomplete="off"
    placeholder="Write the password of your network here"
    bind:value={values.password}
  />
{/if}

<Checkbox label="Hidden?" bind:checked={values.hidden} />
