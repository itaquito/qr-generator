<script lang="ts" generics="T extends string">
  import type { HTMLSelectAttributes } from 'svelte/elements';

  import { ChevronDown } from '@lucide/svelte';

  import { controlClass, labelClass } from './field.ts';

  interface Props extends Omit<HTMLSelectAttributes, 'value'> {
    label: string;
    value: T;
    options: { value: T; label: string }[];
  }

  const uid = $props.id();

  let {
    label,
    value = $bindable(),
    options,
    id = uid,
    class: className,
    ...rest
  }: Props = $props();
</script>

<div class="flex flex-col">
  <label class={labelClass} for={id}>{label}</label>
  <div class="relative w-fit">
    <select
      {id}
      class={[controlClass, 'cursor-pointer appearance-none pr-8', className]}
      bind:value
      {...rest}
    >
      {#each options as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <ChevronDown
      class="pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2"
      aria-hidden="true"
    />
  </div>
</div>
