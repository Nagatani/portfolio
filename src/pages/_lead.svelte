<section class="lead">
  <h2>いっそのこと、<br>猫になれたらいいのに……</h2>
  <p>「嗚呼、猫のように生きたい……」と常日頃から言っているものの、そんな理想が叶うわけもなく、なんだかんだで馬車馬のように働いています。</p>
  <p>フリーランスでプログラマ、システムエンジニア、フロントエンドエンジニア、講師など情報システムに関わるさまざまなお仕事や研究開発をさせてもらってます。</p>
  <p>お仕事のご依頼は、すべて受けさせていただくわけではありませんが、「おもしろそう」と感じたお仕事は積極的に受けさせていただいております。「おもしろそう」なお仕事、または働かずしてもらえるお給金があれば、ぜひ<a href="/work">ご連絡</a>をください。お待ちいたしております。</p>
  <p class="caption-name">ナガタニ　ヒデヒロ</p>
</section>

<style>
.lead {
  min-height: 100vh;
  display:flex;
  align-items: flex-start;
  justify-content:center;
  flex-direction: column;
  margin:0 auto;
  width: 100%;
  padding: calc(var(--space) * 2) var(--space);
  writing-mode: vertical-rl;
  color: var(--title-color);
  letter-spacing: 0.05em;

  h2 {
    font-size: 1.424em;
    text-align: unset;
    line-height: 1.5;
    margin: 0;
    padding-left: calc(var(--space) / 4);
  }

  p {
    
    padding: 0 .5rem;
    line-height: 1.8;
    height: 100%;
    text-align: justify;
    &::first-letter {
      padding-top: 1em;
    }
    &.caption-name {
      text-align: right;
    }
  }
}
/* 縦書きは画面が低いほど列が増えて横幅を取るため、収まらない大きさでは横書きにする。
   文章を増やしたときは、横スクロールが出ないか確かめて条件を見直す */
@media screen and (max-width: 720px),
  screen and (max-width: 900px) and (max-height: 874px),
  screen and (max-width: 1250px) and (max-height: 749px),
  screen and (max-height: 599px) {
  .lead {
    height: auto;
    max-width: var(--content-width);
    writing-mode: horizontal-tb;
    padding: calc(var(--space) * 2) calc(var(--space) / 2);
    h2 {
      padding: 0;
      padding-bottom: calc(var(--space) / 4);
    }
    p {
      padding: .5rem 0;
      width: 100%;
    }
  }
}
</style>
