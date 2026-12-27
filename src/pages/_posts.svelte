<script lang="ts">
  import { isActive } from "../router";
  const links = [
    ['/about-programming', 'About Programming', 'プログラミングのこと', '/images/article/fatos-bytyqi-Agx5_TLsIf4-unsplash-thumb.webp', 'プログラミングなんもわからん'],
    ['/about-part-time-instructor', 'About Part-time Instructor', '非常勤講師のこと', '/images/article/priscilla-du-preez-Q7wGvnbuwj0-unsplash-thumb.webp', '人にもの教えるの本当にわからん'],
    ['/about-research-and-development', 'About R&D', '研究・開発のこと', '/images/article/fabio-oyXis2kALVg-unsplash-thumb.webp', '進捗はありません！！１']
  ]
</script>

<div class="posts">
  <h4>もう少し詳しいこと</h4>
  <div class="posts__contanier">
    {#each links as [path, name, desc, thumb, lead]}
    <a class="card" href={path} class:active={$isActive(path)}>
      <div class="card__header">
        <img src="{ thumb }" alt="card__image" class="card__image" width="800" height="450" loading="lazy" decoding="async">
      </div>
      <div class="card__body">
        <h3>{ name }</h3>
        <h4>{ desc }</h4>
        <p>{ lead }</p>
      </div>
    </a>
    {/each}
  </div>
</div>

<style>
.posts {
  /* セクションの間隔。_portal.svelte と揃える */
  margin-top: 7rem;

  & > h4 {
    text-align: center;
  }
}
.posts__contanier {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  justify-content: center;
  width: 1200px;
  max-width: 90%;
  margin: 0 auto;
  margin-block: 2rem 5rem;
  gap: 2rem;

  img {
    width: 100%;
    /* img の height 属性より、下の縦横比を優先する */
    height: auto;
    aspect-ratio: 16 / 9;
    display: block;
    object-fit: cover;
  }

  /* ファイルの中身を確かめ、タイトルを出力するコマンドに見立てる */
  h3::before,
  h3::after,
  h4::before,
  h4::after {
    color: var(--dark-026);
  }
  h3::before {
    content: "# cat '";
  }
  h3::after {
    content: ".md'";
  }
  h4::before {
    content: "$ echo '";
  }
  h4::after {
    content: "'";
  }
}
</style>
