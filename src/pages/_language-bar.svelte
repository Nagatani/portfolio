<script lang="ts">
  export let languages: { name: string; percent: number }[];

  // 言語ごとに固定の色。色覚の違いがあっても、同じ作品の中で隣り合う色を見分けやすい組み合わせにしている。
  // ここにない言語と「その他」は灰色で表示する
  const colors: Record<string, string> = {
    TypeScript: "#257de0",
    Rust: "#00b894",
    JavaScript: "#f2a600",
    HTML: "#ec4647",
    CSS: "#008a17",
    Elixir: "#6a4ce2",
    Python: "#783c6b",
    Java: "#7a1aa4",
    Kotlin: "#a09520",
    Lean: "#d52ba1",
    PowerShell: "#b47af4",
    "C++": "#864f08",
    C: "#1b549b",
    Shell: "#986097",
    Ruby: "#a2041c"
  };
  const colorOf = (name: string) => colors[name] ?? "#8a8a8a";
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
