<script lang="ts">
  import type { SMSValues } from './format.ts';

  import Input from '#lib/components/ui/Input.svelte';
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const values = $state<SMSValues>({ phone: '', message: '' });

  syncContent(() => format(values));
</script>

<Input
  label="Phone number"
  type="tel"
  inputmode="tel"
  autocomplete="off"
  placeholder="Write the receiver phone number here, e.g. +1 555 123 4567"
  bind:value={values.phone}
/>

<TextArea
  label="Message"
  placeholder="Write the message here"
  rows={4}
  bind:value={values.message}
/>
