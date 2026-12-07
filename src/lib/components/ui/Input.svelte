<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  import { controlClass, labelClass } from './field.ts';

  interface Props extends Omit<HTMLInputAttributes, 'value'> {
    label: string;
    value?: string;
  }

  const uid = $props.id();

  let {
    label,
    value = $bindable(''),
    id = uid,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div class="flex flex-col">
  <label class={labelClass} for={id}>{label}</label>
  <input {id} class={[controlClass, className]} bind:value {...rest} />
</div>
