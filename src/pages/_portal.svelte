<script lang="ts">
  import WritingList from "./_writing-list.svelte";
  import BlogLinks from "./_blog-links.svelte";
  import ActivityList from "./_activity-list.svelte";
  import BookList from "./_book-list.svelte";
  import ProjectList from "./_project-list.svelte";
</script>

<section class="portal">
  <h2>最近書いたもの</h2>
  <BlogLinks />
  <WritingList limit={5} />
  <p class="portal__more"><a href="/writing">書いたものをすべて見る</a></p>
</section>

<section class="portal">
  <h2>書籍</h2>
  <BookList heading="h3" />
</section>

<section class="portal portal--wide">
  <h2>最近つくって公開しているもの</h2>
  <ProjectList limit={6} heading="h3" />
  <p class="portal__more"><a href="/projects">もうちょっと公開されているものを見る</a></p>
</section>

<section class="portal">
  <h2>最近さわっているもの</h2>
  <ActivityList />
</section>

<style>
.portal {
  width: var(--content-width);
  max-width: 90%;
  /* セクションの間隔。_posts.svelte と揃える */
  margin: 7rem auto 0;
  h2 {
    font-size: 1.266em;
    text-align: center;
    margin-bottom: 2rem;
  }
}

.portal--wide {
  width: 1200px;
}
.portal__more {
  margin: 1.5rem 0 0;
  text-align: center;
  font-size: 0.9rem;
}
</style>
