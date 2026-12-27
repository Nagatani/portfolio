<script lang="ts">
  import Navigation from "./_navigation.svelte";
  const links = [
    ['/writing', '書いたもの'],
    ['/projects', 'つくったもの'],
    ['/books', '書籍・教材'],
    ['/timeline', 'これまでの活動'],
    ['/about-programming', 'プログラミングのこと'],
    ['/about-part-time-instructor', '非常勤講師のこと'],
    ['/about-research-and-development', '研究・開発のこと'],
    ['/work', 'お仕事のご依頼']
  ]
</script>

<Navigation links={ links } />
<slot/>

<style lang="scss">
  
</style>