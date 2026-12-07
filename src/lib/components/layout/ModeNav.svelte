<script lang="ts">
  import { page } from '$app/state';

  import { findMode, MODES } from '../../modes.ts';

  let { class: className }: { class?: string } = $props();

  const currentMode = $derived(findMode(page.url.pathname));

  // On small screens the tabs scroll horizontally; keep the active one visible.
  function revealWhenCurrent(current: boolean) {
    return (element: HTMLElement) => {
      if (current)
        element.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
  }
</script>

<nav aria-label="QR code type" class={['bg-white shadow-sm', className]}>
  <ul class="flex overflow-x-auto lg:flex-col">
    {#each MODES as mode (mode.href)}
      {@const current = mode === currentMode}
      <li class="shrink-0" {@attach revealWhenCurrent(current)}>
        <a
          href={mode.href}
          title={mode.description}
          aria-current={current ? 'page' : undefined}
          class={[
            'flex items-center border-b-4 px-4 py-3 transition-colors lg:border-b-0 lg:border-l-4 lg:px-6 lg:py-4',
            current
              ? 'border-primary text-primary'
              : 'border-transparent hover:border-indigo-100',
          ]}
        >
          <mode.icon class="mr-2 size-7.5 shrink-0" aria-hidden="true" />
          {mode.name}
        </a>
      </li>
    {/each}
  </ul>
</nav>
