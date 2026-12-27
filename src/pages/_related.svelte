<script lang="ts">
  // 記事の後に載せる、内容の近いコンテンツ
  import BookList from "./_book-list.svelte";
  import Posts from "./_posts.svelte";
  import ProjectList from "./_project-list.svelte";
  import WritingList from "./_writing-list.svelte";

  export let type: "projects" | "books" | "writing" | "posts";
</script>

{#if type === "posts"}
<Posts />
{:else}
<section class="related" class:related--wide={type === "projects"}>
  {#if type === "projects"}
  <h2>最近つくって公開しているもの</h2>
  <ProjectList limit={3} heading="h3" />
  <p class="related__more"><a href="/projects">もうちょっと公開されているものを見る</a></p>
  {:else if type === "books"}
  <h2>書籍</h2>
  <BookList heading="h3" />
  {:else if type === "writing"}
  <h2>最近書いたもの</h2>
  <WritingList limit={3} />
  <p class="related__more"><a href="/writing">書いたものをすべて見る</a></p>
  {/if}
</section>
{/if}

<style>
.related {
  width: var(--content-width);
  max-width: 90%;
  margin: 7rem auto 5rem;

  h2 {
    font-size: 1.266em;
    text-align: center;
    margin-bottom: 2rem;
  }
}
.related--wide {
  width: 1200px;
}
.related__more {
  margin: 1.5rem 0 0;
  text-align: center;
  font-size: 0.9rem;
}
</style>
