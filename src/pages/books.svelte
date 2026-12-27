<script lang="ts">
  import { url } from "@roxi/routify";
  import Article from "./_article.svelte";
  import BookList from "./_book-list.svelte";
</script>

<Article title="Books" description="書籍・教材">
  <BookList />
  <p class="note">講義の様子は<a href={$url("/about-part-time-instructor")}>非常勤講師のこと</a>、講義のために作ったツールは<a href={$url("/projects")}>つくったもの</a>にあります。</p>
</Article>

<style>
.note {
  margin-top: 1.5rem;
  font-size: 0.9rem;
}
</style>
