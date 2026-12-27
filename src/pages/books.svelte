<script lang="ts">
  import Article from "./_article.svelte";
  import BookList from "./_book-list.svelte";
</script>

<Article title="Books" description="書籍" cover_image="/images/article/kazuend-DHk_mju83z0-unsplash.webp" related="posts">
  <BookList />
  <p class="note">講義の様子は<a href="/about-part-time-instructor">非常勤講師のこと</a>、講義のために作ったツールは<a href="/projects">つくったもの</a>にあります。</p>
</Article>

<style>
.note {
  margin-top: 1.5rem;
  font-size: 0.9rem;
}
</style>
