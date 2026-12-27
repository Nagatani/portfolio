<script lang="ts">
  import portal from "../data/portal.json";

  // 表示する件数。省略するとすべて表示する
  export let limit = Infinity;

  $: posts = portal.posts.slice(0, limit);
</script>

<ul class="writing-list">
  {#each posts as { title, url, date, summary, source } (url)}
  <li>
    <p class="writing-list__meta"><time datetime={date}>{date}</time> {source}</p>
    <a href={url}>{title}</a>
    {#if summary}
    <p class="writing-list__summary">{summary}</p>
    {/if}
  </li>
  {/each}
</ul>

<style lang="scss">
.writing-list {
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
  &__meta {
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    font-size: 0.75rem;
    color: var(--dark-054);
  }
  &__summary {
    font-size: 0.8rem;
    color: var(--dark-054);
  }
}
</style>
