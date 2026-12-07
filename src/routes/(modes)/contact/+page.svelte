<script lang="ts">
  import type { ContactValues } from './format.ts';

  import Input from '#lib/components/ui/Input.svelte';
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const values = $state<ContactValues>({
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    note: '',
  });

  syncContent(() => format(values));
</script>

<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
  <Input
    label="First name"
    autocomplete="given-name"
    placeholder="Write your first name here"
    bind:value={values.firstName}
  />

  <Input
    label="Last name"
    autocomplete="family-name"
    placeholder="Write your last name here"
    bind:value={values.lastName}
  />
</div>

<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
  <Input
    label="Organization"
    autocomplete="organization"
    placeholder="Write your organization here"
    bind:value={values.organization}
  />

  <Input
    label="Job title"
    autocomplete="organization-title"
    placeholder="Write your job title here"
    bind:value={values.title}
  />
</div>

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

<Input
  label="Website"
  type="url"
  inputmode="url"
  autocomplete="url"
  placeholder="Write your website here"
  bind:value={values.website}
/>

<TextArea
  label="Notes"
  placeholder="Write any notes for your contact here"
  rows={3}
  bind:value={values.note}
/>
