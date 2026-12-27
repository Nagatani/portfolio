<script lang="ts">
  import Layout from "./pages/_module.svelte";
  import { page, startRouter } from "./router";

  startRouter();
</script>

<Layout>
  {#if $page}
  <svelte:component this={$page.component} />
  {/if}
</Layout>
