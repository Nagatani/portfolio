<script lang="ts">
  import portal from "../data/portal.json";
  import LanguageBar from "./_language-bar.svelte";

  // 表示する件数。省略するとすべて表示する
  export let limit = Infinity;

  $: projects = portal.projects.slice(0, limit);
</script>

<ul class="project-list">
  {#each projects as { name, url, repo, languages, description } (repo)}
  <li class="card">
    <div class="card__body">
      <h3 class="project-list__name"><a class="card__link" href={url}>{name}</a></h3>
      <p>{description}</p>
      <div class="project-list__languages"><LanguageBar {languages} /></div>
      <p class="project-list__meta">
        <a class="card__sub-link" href={repo} aria-label={`${name}のソースコード（GitHub）`}>GitHub</a>
      </p>
    </div>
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
  gap: 2rem;
}
/* 説明の長さが違っても、カードの下端に揃える */
.project-list__languages {
  margin-top: auto;
}
.project-list__meta {
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  align-self: flex-end;
}
</style>
