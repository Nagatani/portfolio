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
      <!-- 中身を確かめてから実行するコマンドに見立てる -->
      <h3 class="project-list__name card__command"><span class="card__muted" aria-hidden="true">$ file</span> {name}</h3>
      <p class="card__output"><span class="card__muted" aria-hidden="true">{name}:</span> {description}</p>
      <div class="project-list__languages"><LanguageBar {languages} /></div>
      <p class="project-list__run card__command">
        <span><a class="card__link" href={url}><span class="card__muted" aria-hidden="true">$ ./</span>{name}</a><span class="card__cursor" aria-hidden="true"></span></span>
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
.project-list__run {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 1em;
}
</style>
