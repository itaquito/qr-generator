<script lang="ts">
  import type { ContactValues } from './format.ts';

  import Input from '#lib/components/ui/Input.svelte';
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const values = $state<ContactValues>({
    name: '',
    organization: '',
    address: '',
    phone: '',
    email: '',
    note: '',
  });

  syncContent(() => format(values));
</script>

<Input
  label="Name"
  autocomplete="name"
  placeholder="Write your name here"
  bind:value={values.name}
/>

<Input
  label="Organization"
  autocomplete="organization"
  placeholder="Write your organization here"
  bind:value={values.organization}
/>

<Input
  label="Address"
  autocomplete="street-address"
  placeholder="Write your address here"
  bind:value={values.address}
/>

<Input
  label="Phone"
  type="tel"
  autocomplete="tel"
  placeholder="Write your phone number here"
  bind:value={values.phone}
/>

<Input
  label="Email"
  type="email"
  autocomplete="email"
  placeholder="Write your email here"
  bind:value={values.email}
/>

<TextArea
  label="Notes"
  placeholder="Write any notes for your contact here"
  rows={3}
  bind:value={values.note}
/>
