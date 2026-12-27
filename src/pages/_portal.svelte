<script lang="ts">
  import { url } from "@roxi/routify";
  import WritingList from "./_writing-list.svelte";
  import BlogLinks from "./_blog-links.svelte";
  import ActivityList from "./_activity-list.svelte";
  import BookList from "./_book-list.svelte";
  import ProjectList from "./_project-list.svelte";
</script>

<section class="portal">
  <h4>最近書いたもの</h4>
  <BlogLinks />
  <WritingList limit={5} />
  <p class="portal__more"><a href={$url("/writing")}>書いたものをすべて見る</a></p>
</section>

<section class="portal">
  <h4>書籍</h4>
  <BookList />
</section>

<section class="portal portal--wide">
  <h4>つくったもの</h4>
  <ProjectList limit={6} />
  <p class="portal__more"><a href={$url("/projects")}>つくったものをすべて見る</a></p>
</section>

<section class="portal">
  <h4>最近さわっているもの</h4>
  <ActivityList />
</section>

<style lang="scss">
.portal {
  width: var(--content-width);
  max-width: 90%;
  // セクションの間隔。_posts.svelte と揃える
  margin: 7rem auto 0;

  &--wide {
    width: 1200px;
  }
  h4 {
    text-align: center;
    margin-bottom: 2rem;
  }
  &__more {
    margin: 1.5rem 0 0;
    text-align: center;
    font-size: 0.9rem;
  }
}
</style>
