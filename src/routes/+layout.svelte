<script lang="ts">
  import '../app.css';

  import rubik from '#lib/assets/fonts/rubik-latin-wght-normal.woff2?url';
  import Header from '#lib/components/layout/Header.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link
    rel="preload"
    href={rubik}
    as="font"
    type="font/woff2"
    crossorigin="anonymous"
  />
</svelte:head>

<header>
  <Header />
</header>

<main>
  {@render children()}
</main>
