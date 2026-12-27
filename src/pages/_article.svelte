<script lang="ts">
  import type { ComponentProps } from "svelte";
  export let title;
  export let description;
  export let cover_image = "";
  /** 画面の横幅を全部使う（一覧のページ用） */
  export let wide = false;
  /** 記事の後に載せるもの。省略すると何も載せない */
  export let related: ComponentProps<Related>["type"] | "" = "";

  // 前のページのタイトルを引き継がないよう、毎回サイト名から組み立てる
  $: document.title = `${title} - ${SITE_TITLE}`;

  import { SITE_TITLE } from "../site";
  import NameCard from "./_namecard.svelte";
  import Related from "./_related.svelte";
  import Footer from "./_footer.svelte";
</script>


<main id="main">
<article class="post-card content-box" class:post-card--wide={wide}>

  <header class="post-card__header" class:post-card__header--no-image={!cover_image}>
    <div class="post-title">
      <h1 class="post-title__text" lang="en">{ title }</h1>
      <p class="post-title__description">{ description }</p>
    </div>
    {#if cover_image}
    <img alt="" class="post-card__image" src="{ cover_image }" fetchpriority="high" />
    {/if}
  </header>

  <div class="post-card__content">
    <slot />
  </div>
</article>
<!-- 記事の右下に、少し重ねて置いた名刺 -->
<section class="article-namecard" class:article-namecard--wide={wide} aria-label="名刺">
  <NameCard small />
</section>
{#if related}
<Related type={related} />
{/if}
</main>
<Footer />

<style>

.post-card {
  width: 100%;
  max-width: var(--content-width);
  margin: 8rem auto 0;
  position: relative;
}

.post-card__header {
  overflow: hidden;
  position: relative;
  width: 100%;
  border-radius: var(--radius) var(--radius) 0 0;
  aspect-ratio: 16 / 9;
}
/* 写真は本文に対して副次的な情報なので、あえてぼかす */
.post-card__header img {
  filter: blur(2px) brightness(1.04);
}
.post-card__header:empty {
  display: none;
}

.post-title {
  font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 2;
  padding: calc(var(--space) / 3);
  padding-top: 40px;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.75);
  background: linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.75) 10%);
}
.post-title h1,
.post-title__description {
  margin: 0;
  font-size: 1rem;
  line-height: 1.15;
  color: var(--title-color);
}
/* content の / の後ろは読み上げる文字。飾りなので空にする（対応していないブラウザでは上の行を使う） */
.post-title h1::before {
  content: "# cat '";
  content: "# cat '" / "";
  color: #555;
}
.post-title h1::after {
  content: ".md'";
  content: ".md'" / "";
  color: #555;
}
.post-title__description::before {
  content: "$ echo '";
  content: "$ echo '" / "";
  color: #555;
}
.post-title__description::after {
  content: "'";
  content: "'" / "";
  color: #555;
}

.post-card__content {
  /* 下は、重ねる名刺が本文にかからないように空ける */
  padding: calc(var(--space) / 3) calc(var(--space) / 3) 5rem;
}

.article-namecard {
  position: relative;
  display: flex;
  justify-content: flex-end;
  max-width: var(--content-width);
  margin: -3.5rem auto 3rem;
  /* 名刺の横の空いた部分で、記事を選べなくならないようにする */
  pointer-events: none;

  :global(.namecard) {
    pointer-events: auto;
    transform: translateX(3rem) rotate(-5deg);
  }
}

.post-card__image {
  display: block;
  width: 100%;
  /* 読み込む前から高さを確保し、本文やスクロール位置がずれないようにする */
  aspect-ratio: 3 / 2;
  object-fit: cover;
}

/* カバー画像のないページ（プライバシーポリシーなど）はタイトルだけを表示する */
.post-card__header.post-card__header--no-image {
  aspect-ratio: auto;
}
.post-card__header--no-image .post-title {
  position: static;
  padding-top: calc(var(--space) / 3);
  background: none;
  border-bottom: 1px solid var(--border-color);
}

@media screen and (max-width: 1024px) {
  .post-card {
    width: 100%;
    margin: 0;
  }

  /* 写真と見出しが、固定ヘッダーの下に隠れないようにする */
  .post-card__header {
    aspect-ratio: auto;
    padding-top: 7rem;
  }

  .article-namecard {
    margin-inline: 1.25rem;

    :global(.namecard) {
      transform: rotate(-5deg);
    }
  }
}

/* スマホでは写真が小さく、見出しを重ねるとほとんど隠れるため、写真の下に置く */
@media screen and (max-width: 600px) {
  .post-card__header {
    display: flex;
    flex-direction: column-reverse;
  }
  .post-title {
    position: static;
    padding-top: calc(var(--space) / 3);
    background: none;
  }
}

/* 横幅を全部使うページ（1024px 以下では、どのページも横幅いっぱいになる） */
@media screen and (min-width: 1025px) {
  .post-card--wide {
    width: calc(100% - 5rem);
    max-width: none;

    /* 写真は、縦に大きくなりすぎないように切り抜く */
    .post-card__header {
      aspect-ratio: auto;
    }
    .post-card__image {
      aspect-ratio: auto;
      height: min(45vh, 22rem);
    }
  }
  .article-namecard--wide {
    max-width: calc(100% - 5rem);

    :global(.namecard) {
      transform: translateX(1rem) rotate(-5deg);
    }
  }
}

</style>
