<script lang="ts">
  import portal from "../data/portal.json";
  import LanguageBar from "./_language-bar.svelte";

  // 表示する件数。省略するとすべて表示する
  export let limit = Infinity;

  $: projects = portal.projects.slice(0, limit);
</script>

<ul class="project-list">
  {#each projects as { name, url, repo, languages, description } (repo)}
  <li>
    <a class="project-list__name" href={url}>{name}</a>
    <p class="project-list__description">{description}</p>
    <div class="project-list__languages"><LanguageBar {languages} /></div>
    <p class="project-list__meta">
      <a href={repo} aria-label={`${name}のソースコード（GitHub）`}>GitHub</a>
    </p>
  </li>
  {/each}
</ul>

<style>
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
}
/* 説明の長さが違っても、カードの下端に揃える */
.project-list__languages {
  margin-top: auto;
}
.project-list__name,
.project-list__meta {
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
}
.project-list__name {
  overflow-wrap: anywhere;
}
.project-list__description {
  font-size: 0.8rem;
  color: var(--body-color);
}
.project-list__meta {
  display: flex;
  justify-content: flex-end;
  font-size: 0.75rem;
  color: var(--dark-054);
}
</style>
