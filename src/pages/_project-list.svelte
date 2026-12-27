<script lang="ts">
  import portal from "../data/portal.json";

  // 表示する件数。省略するとすべて表示する
  export let limit = Infinity;

  $: projects = portal.projects.slice(0, limit);
</script>

<ul class="project-list">
  {#each projects as { name, url, repo, language, description } (repo)}
  <li>
    <a class="project-list__name" href={url}>{name}</a>
    <p class="project-list__description">{description}</p>
    <p class="project-list__meta">
      <span>{language}</span>
      <a href={repo} aria-label={`${name}のソースコード（GitHub）`}>GitHub</a>
    </p>
  </li>
  {/each}
</ul>

<style lang="scss">
.project-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
  gap: 1.5rem;

  li {
    margin: 0;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: .5rem;
    border-radius: 1em;
    box-shadow: 0 .1rem 1rem rgba(0, 0, 0, 0.1);
    background: linear-gradient(to bottom, #FFFFFF, #ECE9E6);
  }
  p {
    margin: 0;
  }
  // 説明の長さが違っても、カードの下端に揃える
  li > p:last-child {
    margin-top: auto;
  }
  &__name,
  &__meta {
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  }
  &__name {
    overflow-wrap: anywhere;
  }
  &__description {
    font-size: 0.8rem;
    color: var(--body-color);
  }
  &__meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    color: var(--dark-054);
  }
}
</style>
