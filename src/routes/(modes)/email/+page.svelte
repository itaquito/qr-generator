<script lang="ts">
  import type { EmailValues } from './format.ts';

  import Input from '#lib/components/ui/Input.svelte';
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const values = $state<EmailValues>({ email: '', subject: '', body: '' });

  syncContent(() => format(values));
</script>

<Input
  label="Email"
  type="email"
  inputmode="email"
  placeholder="Write the receiver email here"
  bind:value={values.email}
/>

<Input
  label="Subject"
  placeholder="Write the subject of the email here"
  bind:value={values.subject}
/>

<TextArea
  label="Body"
  placeholder="Write the body of the email here"
  rows={4}
  bind:value={values.body}
/>
