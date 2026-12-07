<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  import { controlClass, labelClass } from './field.ts';

  interface Props extends Omit<
    HTMLInputAttributes,
    'value' | 'min' | 'max' | 'type'
  > {
    label: string;
    value: number;
    min: number;
    max: number;
  }

  const uid = $props.id();

  let {
    label,
    value = $bindable(),
    min,
    max,
    id = uid,
    class: className,
    ...rest
  }: Props = $props();

  // Only whole numbers inside [min, max] are committed; anything else is
  // reverted to the last valid value when the field loses focus.
  function handleInput(event: Event & { currentTarget: HTMLInputElement }) {
    const next = event.currentTarget.valueAsNumber;
    if (Number.isInteger(next) && next >= min && next <= max) value = next;
  }

  function handleBlur(event: Event & { currentTarget: HTMLInputElement }) {
    event.currentTarget.value = String(value);
  }
</script>

<div class="flex flex-col">
  <label class={labelClass} for={id}>{label}</label>
  <input
    {id}
    type="number"
    inputmode="numeric"
    step="1"
    {min}
    {max}
    {value}
    class={[controlClass, className]}
    oninput={handleInput}
    onblur={handleBlur}
    {...rest}
  />
</div>
