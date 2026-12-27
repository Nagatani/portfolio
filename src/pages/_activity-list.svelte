<script lang="ts">
  import portal from "../data/portal.json";
</script>

<ul class="activity-list">
  {#each portal.activity as { name, url, date } (url)}
  <li><time datetime={date}>{date}</time> <a href={url}>{name}</a></li>
  {/each}
</ul>

<style lang="scss">
.activity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: .5rem 1.5rem;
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
}
</style>
