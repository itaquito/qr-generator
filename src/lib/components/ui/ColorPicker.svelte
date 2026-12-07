<script lang="ts">
  import { labelClass } from './field.ts';

  interface Props {
    label: string;
    /** A hex color: #rgb, #rgba, #rrggbb or #rrggbbaa. */
    value: string;
  }

  const id = $props.id();

  let { label, value = $bindable() }: Props = $props();

  const HEX_COLOR = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

  // What the user is typing. Only valid colors are committed to `value`, so a
  // half-typed color never reaches the QR renderer.
  let draft = $derived(value);

  /** `<input type="color">` only understands #rrggbb. */
  const swatch = $derived.by(() => {
    if (value.length === 4 || value.length === 5) {
      return '#' + [...value.slice(1, 4)].map((c) => c + c).join('');
    }
    return value.slice(0, 7);
  });
</script>

<div class="flex flex-col">
  <label class={labelClass} for={id}>{label}</label>
  <div class="flex">
    <input
      {id}
      type="text"
      spellcheck="false"
      autocomplete="off"
      maxlength="9"
      class={[
        'w-24 rounded-l-sm border-2 border-border bg-white px-2 shadow-sm transition-colors outline-none focus:border-primary',
        !HEX_COLOR.test(draft) && 'border-red-500 focus:border-red-500',
      ]}
      value={draft}
      oninput={(e) => {
        draft = e.currentTarget.value;
        if (HEX_COLOR.test(draft)) value = draft.toLowerCase();
      }}
      onblur={() => (draft = value)}
    />
    <input
      type="color"
      aria-label="{label} swatch"
      class="h-auto w-10 cursor-pointer rounded-r-sm border-2 border-l-0 border-border bg-white shadow-sm"
      value={swatch}
      oninput={(e) => (value = e.currentTarget.value)}
    />
  </div>
</div>
