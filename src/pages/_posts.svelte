<script lang="ts">
  const links = [
    ['/about-programming', 'About Programming', 'プログラミングのこと', '/images/article/tai-bui-wjK7o1j7F-Y-unsplash-thumb.webp', 'プログラミングなんもわからん'],
    ['/about-part-time-instructor', 'About Part-time Instructor', '非常勤講師のこと', '/images/article/ksenia-obukhova-BWfJvlISbmk-unsplash-thumb.webp', '人にもの教えるの本当にわからん'],
    ['/about-research-and-development', 'About R&D', '研究・開発のこと', '/images/article/wonderlane-6jA6eVsRJ6Q-unsplash-thumb.webp', '進捗はありません！！１']
  ]
</script>

<section class="posts">
  <h2>もう少し詳しいこと</h2>
  <ul class="posts__contanier">
    {#each links as [path, name, desc, thumb, lead]}
    <li class="card">
      <div class="card__header">
        <img src="{ thumb }" alt="" class="card__image" width="800" height="450" loading="lazy" decoding="async">
      </div>
      <div class="card__body">
        <h3><a class="card__link" href={path} lang="en">{ name }</a></h3>
        <p class="posts__name">{ desc }</p>
        <p>{ lead }</p>
      </div>
    </li>
    {/each}
  </ul>
</section>

<style>
.posts {
  /* セクションの間隔。_portal.svelte と揃える */
  margin-top: 7rem;

  & > h2 {
    font-size: 1.266em;
    text-align: center;
  }
}
.posts__contanier {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  justify-content: center;
  width: 1200px;
  max-width: 90%;
  list-style: none;
  padding: 0;
  margin: 2rem auto 5rem;
  gap: 2rem;

  img {
    width: 100%;
    /* img の height 属性より、下の縦横比を優先する */
    height: auto;
    aspect-ratio: 16 / 9;
    display: block;
    object-fit: cover;
  }

  /* ファイルの中身を確かめ、タイトルを出力するコマンドに見立てる。
     content の / の後ろは読み上げる文字。飾りなので空にする（対応していないブラウザでは上の行を使う） */
  .posts__name {
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    line-height: 1.15;
  }
  h3::before,
  h3::after,
  .posts__name::before,
  .posts__name::after {
    color: var(--dark-026);
  }
  h3::before {
    content: "# cat '";
    content: "# cat '" / "";
  }
  h3::after {
    content: ".md'";
    content: ".md'" / "";
  }
  .posts__name::before {
    content: "$ echo '";
    content: "$ echo '" / "";
  }
  .posts__name::after {
    content: "'";
    content: "'" / "";
  }
}
</style>
