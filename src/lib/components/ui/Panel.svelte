<script lang="ts">
  import type { LucideIcon } from '@lucide/svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    description: string;
    icon: LucideIcon;
    /** Heading level; the main card uses h2, sub-panels h3. */
    level?: 'h2' | 'h3';
    children: Snippet;
  }

  let {
    title,
    description,
    icon: Icon,
    level = 'h3',
    children,
  }: Props = $props();
</script>

<section class="w-full rounded-sm bg-white p-2 shadow-sm">
  <div class="mb-2">
    <svelte:element
      this={level}
      class={[
        'flex items-center text-xl font-bold',
        level === 'h2' && 'text-primary',
      ]}
    >
      <Icon class="mr-2 size-7.5 shrink-0 text-primary" aria-hidden="true" />
      {title}
    </svelte:element>
    <p class={level === 'h3' ? 'text-justify text-sm' : 'sm:text-justify'}>
      {description}
    </p>
  </div>

  {@render children()}
</section>
