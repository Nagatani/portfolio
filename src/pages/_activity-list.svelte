<script lang="ts">
  import portal from "../data/portal.json";

  // 「つくったもの」にも載せている作品は、そちらと同じ説明にする
  const descriptions = new Map(portal.projects.map(({ repo, description }) => [repo, description]));
  const activity = portal.activity.map((item) => ({
    ...item,
    description: descriptions.get(item.url) || item.description
  }));
</script>

<ul class="activity-list">
  {#each activity as { name, url, description, date } (url)}
  <li>
    <time datetime={date}>{date}</time>
    <div>
      <a href={url}>{name}</a>
      {#if description}<p class="activity-list__description">{description}</p>{/if}
    </div>
  </li>
  {/each}
</ul>

<style lang="scss">
.activity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 1rem 1.5rem;
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  font-size: 0.8rem;

  li {
    display: flex;
    gap: .75rem;
    margin: 0;
    overflow-wrap: anywhere;
  }
  time {
    flex-shrink: 0;
    color: var(--dark-054);
  }
  &__description {
    margin: 0;
    font-family: 'BIZ UDPMincho', serif;
    font-size: 0.75rem;
    color: var(--dark-054);
  }
}
</style>
