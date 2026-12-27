<script lang="ts">
  import { feeds } from "../data/portal-sources.json";
</script>

<ul class="blog-links">
  {#each feeds as { name, site, label, description } (site)}
  <li class="card">
    <div class="card__body">
      <h3><a class="card__link" href={site}>{name}</a></h3>
      <h4>{label}</h4>
      <p>{description}</p>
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
</style>
