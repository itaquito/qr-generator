<script lang="ts">
  import type { CalendarValues } from './format.ts';

  import Checkbox from '#lib/components/ui/Checkbox.svelte';
  import Input from '#lib/components/ui/Input.svelte';
  import TextArea from '#lib/components/ui/TextArea.svelte';
  import { syncContent } from '#lib/qr/state.svelte.ts';

  import { format } from './format.ts';

  const values = $state<CalendarValues>({
    title: '',
    location: '',
    description: '',
    allDay: false,
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
  });

  syncContent(() => format(values));
</script>

<Input
  label="Title"
  autocomplete="off"
  placeholder="Write the name of the event here"
  bind:value={values.title}
/>

<Checkbox label="All day?" bind:checked={values.allDay} />

<div class={['grid gap-4', !values.allDay && 'grid-cols-2']}>
  <Input label="Start date" type="date" bind:value={values.startDate} />
  {#if !values.allDay}
    <Input label="Start time" type="time" bind:value={values.startTime} />
  {/if}
</div>

<div class={['grid gap-4', !values.allDay && 'grid-cols-2']}>
  <Input
    label="End date"
    type="date"
    min={values.startDate || undefined}
    bind:value={values.endDate}
  />
  {#if !values.allDay}
    <Input label="End time" type="time" bind:value={values.endTime} />
  {/if}
</div>

<Input
  label="Location"
  autocomplete="off"
  placeholder="Write where the event takes place here"
  bind:value={values.location}
/>

<TextArea
  label="Description"
  placeholder="Write the details of the event here"
  rows={4}
  bind:value={values.description}
/>
