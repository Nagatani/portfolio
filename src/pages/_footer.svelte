<script lang="ts">
  import CatFace from "./_cat-face.svelte";

  // 紙のふちに掛けた前足。上は紙の後ろに続いているので、線で閉じない
  const paws = "M22 0 V13 A16 13 0 0 0 54 13 V0 M106 0 V13 A16 13 0 0 0 138 13 V0";
</script>

<!--
  ヘッダーを上下に反転したように、白と紺の紙を重ねたフッター。
  スクロールすると、奥の紺は左側が、白は右側が持ち上がるように傾き、手前の紺が下から重なり、
  最後にサビねこが手前の紙から、キジトラが白い紙から顔を出す。
  動きは CSS のスクロール連動アニメーションだけで付けている。
-->
<footer class="footer">
  <div class="paper paper--back" aria-hidden="true"></div>
  <svg class="cat cat--kiji" viewBox="0 0 160 134" aria-hidden="true"><CatFace kind="kiji" id="footer-kiji" /></svg>
  <div class="paper paper--white" aria-hidden="true"></div>

  <svg class="paws paws--kiji" viewBox="0 0 160 30" aria-hidden="true">
    <path class="ink kiji-fur" d={paws} />
    <path class="ink ink--fuzz" d={paws} />
    <path class="ink ink--hair" d={paws} />
    <path class="toes" d="M33 15 V23 M43 15 V23 M117 15 V23 M127 15 V23" />
  </svg>
  <svg class="cat cat--sabi" viewBox="0 0 160 134" aria-hidden="true"><CatFace kind="sabi" id="footer-sabi" /></svg>

  <div class="paper paper--front" aria-hidden="true"></div>

  <!-- 手前の紙のふちに掛けた前足 -->
  <svg class="paws paws--sabi" viewBox="0 0 160 30" aria-hidden="true">
    <path class="ink sabi-fur" d={paws} />
    <path class="orange" d="M106 0 H138 V13 A16 13 0 0 1 106 13 Z" />
    <path class="ink ink--fuzz" d={paws} />
    <path class="ink ink--hair" d={paws} />
    <path class="toes" d="M33 15 V23 M43 15 V23 M117 15 V23 M127 15 V23" />
  </svg>

  <div class="footer__content">
    <nav class="footer__links" aria-label="フッターメニュー">
      <a href="/work">お仕事のご依頼</a>
      <a href="/privacy-policy">プライバシーポリシー</a>
    </nav>
    <small class="footer__copyright">© 2011–{ new Date().getFullYear() } @Nagatani</small>
  </div>
</footer>

<style>
.footer {
  /* 手前の紙の、左端での高さ。リンクと著作権表示はこの中に収める */
  --front: min(11rem, 45vh);
  /* 手前の紙の傾きと、右端までに上がる高さ（幅に対する割合 = 傾きの正接） */
  --front-angle: -3deg;
  --front-rise: .0524;
  /* 白い紙も同じ */
  --white-angle: -8.5deg;
  --white-rise: .1495;
  --cat: clamp(84px, 11vw, 150px);

  position: relative;
  height: calc(var(--front) + 3rem + 17vw);
  /* 傾けた紙の、はみ出した部分を隠す */
  overflow: hidden;
  overflow: clip;
  color: var(--bg-color);
  /* フッターが画面に入ってから、すべて見えるまでを、下のアニメーションの進み具合にする */
  view-timeline: --footer block;
}

/* ---- 重ねた紙 ---- */
.paper {
  position: absolute;
  left: 0;
  width: 100%;
  /* 傾けても下に隙間ができないよう、画面の外まで伸ばす */
  bottom: -30vw;
  box-shadow: 0 -3px 6px rgba(0, 0, 0, 0.16), 0 -3px 6px rgba(0, 0, 0, 0.23);
}
.paper--back {
  height: calc(var(--front) + 1rem + 30vw);
  background: #2c3e50;
  transform: skewY(8deg);
  transform-origin: bottom right;
}
.paper--white {
  height: calc(var(--front) + 30vw);
  background: #fff;
  transform: skewY(var(--white-angle));
  transform-origin: bottom left;
}
.paper--front {
  height: calc(var(--front) + 30vw);
  background: linear-gradient(to bottom, #34485c, #2c3e50 6rem);
  transform: skewY(var(--front-angle));
  transform-origin: bottom left;
}

/* ---- 紙の後ろから顔を出すねこ ---- */
.cat--sabi,
.paws--sabi {
  /* ねこの中心の位置（左端から、幅に対する割合）と、そこでの紙のふちの高さ */
  --x: .76;
  --edge: calc(var(--front) + 100vw * var(--front-rise) * var(--x));
  --angle: var(--front-angle);
}
.cat--kiji,
.paws--kiji {
  --x: .27;
  --edge: calc(var(--front) + 100vw * var(--white-rise) * var(--x));
  --angle: var(--white-angle);
}
.cat,
.paws {
  position: absolute;
  left: calc(100% * var(--x) - var(--cat) / 2);
  width: var(--cat);
  rotate: var(--angle);
}
.cat {
  /* あごが紙のふちに隠れる高さ */
  bottom: calc(var(--edge) - var(--cat) * .16);
  overflow: visible;
}
.paws {
  bottom: calc(var(--edge) - var(--cat) * .15);
  transform-origin: top;
}
.paws { overflow: visible; }
.sabi-fur { fill: #4b423d; }
.kiji-fur { fill: #c8a77d; }
.orange { fill: #f0a65e; }
.ink { stroke: #1f1a18; stroke-width: 5; }
.ink--fuzz { fill: none; stroke-width: 6.3; stroke-dasharray: 2.9 1.3 1.7 2.1 4.1 .9 2.3 1.6; }
.ink--hair { fill: none; stroke-width: 7.8; stroke-dasharray: .9 3.7 1.3 5.2 .7 2.9 1.1 4.4; }
.toes { fill: none; stroke: #1f1a18; stroke-width: 3; stroke-linecap: round; }
/* サビねこはリンクのある左下を、キジトラはサビねこのほうを見ている */
.cat--sabi :global(.pupils) { transform: translate(-4px, 3px); }
.cat--kiji :global(.pupils) { transform: translate(5px, 1px); }

/* ---- リンクと著作権表示 ---- */
.footer__content {
  position: absolute;
  inset: auto 0 0;
  height: var(--front);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5em;
  padding: 1rem;
  text-align: center;
  font-size: .8em;
}
.footer__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .5em 2em;

  a {
    color: var(--bg-color);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
.footer__copyright {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  font-size: .75rem;
}

/* ---- スクロールに合わせた動き ----
   上までの指定が動き終わった形なので、対応していないブラウザ、動きを減らす設定、
   スクロールできない短いページでは、重なり終わった状態で表示される */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .paper,
    .cat,
    .paws,
    .cat :global(.pupils),
    .footer__content {
      /* animation: linear both とまとめて書くと、ビルド時の圧縮で both が消えてしまう */
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --footer;
    }
    .paper--back {
      animation-name: rise;
      animation-range: entry 0% entry 52%;
    }
    .paper--white {
      animation-name: rise;
      animation-range: entry 12% entry 62%;
    }
    .paper--front {
      animation-name: rise;
      animation-range: entry 34% entry 68%;
    }
    .footer__content {
      animation-name: from-bottom;
      animation-range: entry 34% entry 68%;
    }
    .cat {
      animation-name: peek;
    }
    .cat--sabi {
      animation-range: entry 69% entry 89%;
    }
    .cat--kiji {
      animation-range: entry 80% entry 98%;
    }
    .paws {
      animation-name: hang;
    }
    .paws--sabi {
      animation-range: entry 72% entry 80%;
    }
    .paws--kiji {
      animation-range: entry 83% entry 90%;
    }
    .cat--sabi :global(.pupils) {
      animation-name: look;
      animation-range: entry 82% entry 98%;
    }
  }
}
/* 紙は上下の移動と傾きだけで動かす。横に動かすと、途中で紙の端が見えて不自然になる */
@keyframes rise {
  from {
    translate: 0 calc(var(--front) * .6);
    transform: skewY(0deg);
  }
}
@keyframes from-bottom {
  from { translate: 0 var(--front); }
}
/* 耳だけ出して様子を見てから、顔を出す */
@keyframes peek {
  /* 手前の紙が上がりきるまでは、隠れる場所がないので見えなくしておく */
  0% { translate: 0 105%; visibility: hidden; }
  35%, 50% { translate: 0 62%; }
  85% { translate: 0 -6%; }
}
@keyframes hang {
  from { scale: 1 0; }
}
/* 右上を見てから、リンクのほうを見る */
@keyframes look {
  0%, 30% { transform: translate(4px, -4px); }
}
</style>
