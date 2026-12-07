<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';

  import { controlClass, labelClass } from './field.ts';

  interface Props extends Omit<HTMLTextareaAttributes, 'value'> {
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
  <textarea
    {id}
    class={[controlClass, 'w-full', className]}
    bind:value
    {...rest}></textarea>
</div>
