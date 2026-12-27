<script lang="ts">
  import { feeds } from "../data/portal-sources.json";

  // curl に渡す形にする（https:// と末尾の / を省く）
  const address = (site: string) => {
    const { host, pathname } = new URL(site);
    return host + (pathname.endsWith("/") ? pathname.slice(0, -1) : pathname);
  };
</script>

<ul class="blog-links">
  {#each feeds as { name, site, label, description } (site)}
  <li class="card">
    <div class="card__body">
      <!-- 別のサイトなので、応答を確かめてから開くコマンドに見立てる -->
      <p class="blog-links__curl card__command" aria-hidden="true"><span class="card__muted">$ curl -I</span> {address(site)}</p>
      <div>
        <p class="card__output card__muted" aria-hidden="true">HTTP/2 200</p>
        <h3 class="card__output"><span class="card__muted" aria-hidden="true">x-title:</span> {label}</h3>
        <p class="card__output"><span class="card__muted" aria-hidden="true">x-description:</span> {description}</p>
      </div>
      <p class="blog-links__open card__command">
        <a class="card__link" href={site}><span class="card__muted" aria-hidden="true">$ open</span> {name}</a><span class="card__cursor" aria-hidden="true"></span>
      </p>
    </div>
  </li>
  {/each}
</ul>

<style>
.blog-links {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 2rem;
  margin: 0 0 2rem;
  padding: 0;
}
/* 長い URL が、PC 幅で1行に収まるように詰める */
.blog-links__curl {
  letter-spacing: -.03em;
}
/* 説明の長さが違っても、カードの下端に揃える */
.blog-links__open {
  margin-top: auto;
}
</style>
