<script lang="ts">
  import Input from '#lib/components/ui/Input.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  let phone = $state('');

  syncContent(() => format(phone));
</script>

<Input
  label="Phone number"
  type="tel"
  inputmode="tel"
  autocomplete="off"
  placeholder="Write the phone number here, e.g. +1 555 123 4567"
  bind:value={phone}
/>
