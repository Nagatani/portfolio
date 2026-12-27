<script lang="ts">
  import books from "../data/books.json";
  import { releaseLabel } from "../timeline";
</script>

<ul class="book-list">
  {#each books as { title, description, released, links } (title)}
  <li>
    <p class="book-list__title">{title}</p>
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

<style lang="scss">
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
  &__title {
    color: var(--title-color);
  }
  &__meta {
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    font-size: 0.75rem;
    color: var(--dark-054);
  }
  &__description {
    font-size: 0.8rem;
  }
  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: .25rem 1.25rem;
    font-size: 0.8rem;
  }
}
</style>
