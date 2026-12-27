<script lang="ts">
  import { focusHeading } from "../router";
  import Navigation from "./_navigation.svelte";
  const links = [
    ['/writing', '書いたもの'],
    ['/projects', 'つくったもの'],
    ['/books', '書籍'],
    ['/about-programming', 'プログラミングのこと'],
    ['/about-part-time-instructor', '非常勤講師のこと'],
    ['/about-research-and-development', '研究・開発のこと'],
    ['/work', 'お仕事のご依頼']
  ]
</script>

<a class="skip-link" href="#main" on:click|preventDefault={() => focusHeading()}>本文へ移動</a>
<Navigation links={ links } />
<slot/>
