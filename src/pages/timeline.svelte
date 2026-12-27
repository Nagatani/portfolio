<script lang="ts">
  import Article from "./_article.svelte";
  import ActivityList from "./_activity-list.svelte";
  import portal from "../data/portal.json";
  import books from "../data/books.json";
  import { buildTimeline, groupByYear } from "../timeline";

  const filters = [
    ["", "すべて"],
    ["writing", "書いたもの"],
    ["project", "つくったもの"],
    ["book", "書籍"]
  ];
  const events = buildTimeline(portal, books);

  let selected = "";

  $: years = groupByYear(events.filter(({ kind }) => !selected || kind === selected));
</script>

<Article title="Timeline" description="これまでの活動">
  <h3>最近さわっているもの</h3>
  <ActivityList />

  <h3>年表</h3>
  <div class="filters" role="group" aria-label="年表に表示する種類">
    {#each filters as [kind, label] (kind)}
    <button type="button" aria-pressed={selected === kind} on:click={() => (selected = kind)}>{label}</button>
    {/each}
  </div>

  {#each years as { year, items } (year)}
  <h4>{year}</h4>
  <ul class="timeline">
    {#each items as { date, label, title, url } (url + date)}
    <li>
      <span class="timeline__meta"><time datetime={date}>{date.slice(5)}</time> {label}</span>
      <a href={url}>{title}</a>
    </li>
    {/each}
  </ul>
  {/each}
</Article>

<style lang="scss">
h3 {
  margin-top: 1.5rem;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;

  button {
    padding: .25rem .75rem;
    border: 1px solid var(--dark-026);
    border-radius: 1em;
    background: none;
    color: var(--body-color);
    font: inherit;
    font-size: 0.8rem;
    cursor: pointer;

    &[aria-pressed="true"] {
      border-color: #2c3e50;
      background: #2c3e50;
      color: #fff;
    }
  }
}
.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 1rem;
  border-left: 2px solid var(--border-color);

  &__meta {
    display: block;
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    font-size: 0.75rem;
    color: var(--dark-054);
  }
}
</style>
