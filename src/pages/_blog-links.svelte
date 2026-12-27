<script lang="ts">
  import { feeds } from "../data/portal-sources.json";
</script>

<ul class="blog-links">
  {#each feeds as { name, site, label, description } (site)}
  <li>
    <p class="blog-links__name"><a href={site}>{name}</a> <span>{label}</span></p>
    <p class="blog-links__description">{description}</p>
  </li>
  {/each}
</ul>

<style lang="scss">
.blog-links {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 1rem 1.5rem;
  margin: 0 0 1.5rem;
  padding: 0;

  li {
    margin: 0;
    padding: .75rem 1rem;
    border-left: 4px solid #2c3e50;
    background: var(--bg-content-color);
  }
  p {
    margin: 0;
  }
  &__name {
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;

    span {
      margin-left: .5em;
      font-size: 0.75rem;
      color: var(--dark-054);
    }
  }
  &__description {
    font-size: 0.8rem;
  }
}
</style>
