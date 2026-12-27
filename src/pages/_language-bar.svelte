<script module lang="ts">
  import portal from "../data/portal.json";
  import { OTHER, languageColors } from "../language-colors";

  // トップページと /projects で同じ色になるように、載せている作品全体から一度だけ決める
  const colors = languageColors(portal.projects);
  const colorOf = (name: string) => colors.get(name) ?? OTHER;
</script>

<script lang="ts">
  export let languages: { name: string; percent: number }[];
</script>

{#if languages.length > 0}
<!-- 割合は下の一覧で読めるため、読み上げの対象から外す -->
<div class="language-bar" aria-hidden="true">
  {#each languages as { name, percent } (name)}
  <span style:flex-grow={percent} style:background={colorOf(name)}></span>
  {/each}
</div>
<ul class="language-names" aria-label="使用言語の割合">
  {#each languages as { name, percent } (name)}
  <li><span class="language-names__mark" style:background={colorOf(name)}></span>{name} {percent.toFixed(1)}%</li>
  {/each}
</ul>
{/if}

<style>
.language-bar {
  display: flex;
  gap: 2px;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;

  span {
    flex-basis: 0;
    min-width: 2px;
  }
}
.language-names {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: .1rem .75rem;
  margin: .4rem 0 0;
  padding: 0;
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  font-size: 0.65rem;
  color: var(--dark-060);

  li {
    margin: 0;
    white-space: nowrap;
  }
}
.language-names__mark {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: .35em;
  border-radius: 50%;
}
</style>
