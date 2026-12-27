<script lang="ts">
  import books from "../data/books.json";
  import { releaseLabel } from "../release";

  // 書名の見出しの段階。置く場所の見出しに合わせる
  export let heading: "h2" | "h3" = "h2";
</script>

<ul class="book-list">
  {#each books as { title, description, released, links } (title)}
  <li>
    <svelte:element this={heading} class="book-list__title">{title}</svelte:element>
    <p class="book-list__meta">
      {#if released}<time datetime={released}>{released}</time>{/if}
      {releaseLabel(released)}
    </p>
    <p class="book-list__description">{description}</p>
    <p class="book-list__links">
      {#each links as { label, url } (url)}
      <a href={url}>{label}</a>
      {/each}
    </p>
  </li>
  {/each}
</ul>

<style>
.book-list {
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    margin: 0;
    padding: 1rem 0;
    border-bottom: 1px solid var(--border-color);
  }
  p {
    margin: 0;
  }
}
.book-list__title {
  margin: 0;
  font-size: 1em;
  line-height: inherit;
  color: var(--title-color);
}
.book-list__meta {
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  font-size: 0.75rem;
  color: var(--dark-060);
}
.book-list__description {
  font-size: 0.8rem;
}
.book-list__links {
  display: flex;
  flex-wrap: wrap;
  gap: .25rem 1.25rem;
  font-size: 0.8rem;
}
</style>
