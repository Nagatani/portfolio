<script context="module" lang="ts">
  // 存在しない URL を開いたときのページ
  export const load = () => ({ status: 404, error: "ページが見つかりません" });
</script>

<script lang="ts">
  import { SITE_TITLE } from "../site";
  import EmptyBoxCat from "./_empty-box-cat.svelte";
  import Footer from "./_footer.svelte";

  document.title = `ページが見つかりません - ${SITE_TITLE}`;
</script>

<div class="page">
  <main class="not-found">
    <h1><span>404</span> ページが見つかりません</h1>
    <EmptyBoxCat />
    <p>箱の中まで探しましたが、何もありませんでした。<br>URLが間違っているか、ページがなくなった可能性があります。</p>
    <p><a href="/">トップページへ戻る</a></p>
  </main>
  <Footer />
</div>

<style lang="scss">
// 中身が短いので、縦に長い画面でもフッターが下端に付くようにする
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100svh;
}
.not-found {
  flex: 1;
  // 固定ヘッダーに隠れない位置から始める
  padding: 8.5rem 1rem 3rem;
  text-align: center;

  h1 {
    margin: 0 0 1.5rem;
    font-size: 1.4rem;

    span {
      display: block;
      font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
      font-size: 3rem;
    }
  }
  p {
    margin: 1.25rem 0 0;
    font-size: 0.9rem;
    // 日本語を文節で折り返す（未対応のブラウザでは行の長さだけを揃える）
    word-break: auto-phrase;
    text-wrap: balance;
  }
}
@media screen and (max-width: 650px) {
  .not-found {
    padding-top: 7.5rem;
  }
}
</style>
