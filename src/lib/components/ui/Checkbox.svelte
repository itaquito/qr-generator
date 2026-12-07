<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  import { labelClass } from './field.ts';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'checked'> {
    label: string;
    checked?: boolean;
  }

  const uid = $props.id();

  let {
    label,
    checked = $bindable(false),
    id = uid,
    ...rest
  }: Props = $props();
</script>

<div class="flex items-center">
  <label class={labelClass} for={id}>{label}</label>
  <input
    {id}
    type="checkbox"
    class="size-4 cursor-pointer accent-primary"
    bind:checked
    {...rest}
  />
</div>
