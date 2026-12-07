<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  let {
    class: className,
    type = 'button',
    children,
    ...rest
  }: HTMLButtonAttributes = $props();
</script>

<button
  {type}
  class={[
    'cursor-pointer rounded-sm border-2 border-primary bg-primary px-2 py-1 text-white shadow-sm transition-colors',
    'hover:bg-white hover:text-primary',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary disabled:hover:text-white',
    className,
  ]}
  {...rest}
>
  {@render children?.()}
</button>
