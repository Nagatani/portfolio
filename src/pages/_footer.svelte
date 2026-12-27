<!--
  ヘッダーを上下に反転したように、白と紺の紙を重ねたフッター。
  スクロールすると、奥の紺が左から、白が右から、手前の紺が下から重なり、最後にねこが顔を出す。
  動きは CSS のスクロール連動アニメーションだけで付けている。
-->
<footer class="footer">
  <div class="paper paper--back" aria-hidden="true"></div>
  <div class="paper paper--white" aria-hidden="true"></div>

  <svg class="cat" viewBox="0 0 160 130" aria-hidden="true">
    <defs>
      <clipPath id="footer-cat-face"><ellipse cx="80" cy="84" rx="60" ry="48" /></clipPath>
    </defs>
    <path class="fur" d="M26 66 L24 10 Q26 4 32 8 L70 40 Z" />
    <path class="patch" d="M134 66 L136 10 Q134 4 128 8 L90 40 Z" />
    <path class="ear-inside" d="M34 50 L33 24 L53 41 Z" />
    <path class="ear-inside" d="M126 50 L127 24 L107 41 Z" />
    <ellipse class="fur" cx="80" cy="84" rx="60" ry="48" />
    <g clip-path="url(#footer-cat-face)">
      <path class="patch" d="M84 32 C86 58 94 70 118 78 C130 84 134 100 150 102 L150 32 Z" />
      <ellipse class="fur-light" cx="80" cy="115" rx="27" ry="19" />
    </g>
    <ellipse class="eye" cx="55" cy="81" rx="14" ry="15" />
    <ellipse class="eye" cx="105" cy="81" rx="14" ry="15" />
    <g class="pupils">
      <ellipse class="pupil" cx="55" cy="81" rx="7" ry="10" />
      <ellipse class="pupil" cx="105" cy="81" rx="7" ry="10" />
      <circle class="glint" cx="58" cy="76" r="3" /><circle class="glint" cx="108" cy="76" r="3" />
    </g>
    <path class="nose" d="M74 102 L86 102 L80 109 Z" />
    <path class="whiskers" d="M40 104 L4 98 M40 110 L4 114 M120 104 L156 98 M120 110 L156 114" />
  </svg>

  <div class="paper paper--front" aria-hidden="true"></div>

  <!-- 手前の紙のふちに掛けた前足 -->
  <svg class="paws" viewBox="0 0 160 30" aria-hidden="true">
    <path class="fur-light" d="M22 0 H54 V14 A16 14 0 0 1 22 14 Z M106 0 H138 V14 A16 14 0 0 1 106 14 Z" />
    <path class="toes" d="M33 16 V25 M43 16 V25 M117 16 V25 M127 16 V25" />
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
  /* ねこの幅と、ねこの中心の位置（左端から、幅に対する割合） */
  --cat: clamp(84px, 11vw, 150px);
  --cat-x: .76;
  /* ねこのいる場所での、手前の紙のふちの高さ */
  --edge: calc(var(--front) + 100vw * var(--front-rise) * var(--cat-x));

  position: relative;
  height: calc(var(--front) + 3rem + 17vw);
  /* 紙は画面の外から入ってくるので、はみ出した部分を隠す */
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
  transform: skewY(-8.5deg);
  transform-origin: bottom left;
}
.paper--front {
  height: calc(var(--front) + 30vw);
  background: linear-gradient(to bottom, #34485c, #2c3e50 6rem);
  transform: skewY(var(--front-angle));
  transform-origin: bottom left;
}

/* ---- 紙の後ろから顔を出すねこ（配色は 404 ページのねこと同じ） ---- */
.cat,
.paws {
  position: absolute;
  left: calc(100% * var(--cat-x) - var(--cat) / 2);
  width: var(--cat);
  rotate: var(--front-angle);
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
.fur { fill: #4a3f3b; }
.fur-light { fill: #f3e7d8; }
.patch { fill: #c97b3d; }
.ear-inside, .nose { fill: #e29a94; }
.eye { fill: #e8cf5a; }
.pupil { fill: #1d1a19; }
.glint { fill: #fff; }
.whiskers { fill: none; stroke: #b9aca0; stroke-width: 1.5; stroke-linecap: round; }
.toes { fill: none; stroke: #b9a48f; stroke-width: 2; stroke-linecap: round; }
/* 目は、リンクのある左下を見ている */
.pupils { transform: translate(-4px, 3px); }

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
    .pupils,
    .footer__content {
      /* animation: linear both とまとめて書くと、ビルド時の圧縮で both が消えてしまう */
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --footer;
    }
    .paper--back {
      animation-name: from-left;
      animation-range: entry 0% entry 55%;
    }
    .paper--white {
      animation-name: from-right;
      animation-range: entry 10% entry 65%;
    }
    .paper--front,
    .footer__content {
      animation-name: from-bottom;
      animation-range: entry 20% entry 68%;
    }
    .cat {
      animation-name: peek;
      animation-range: entry 70% entry 94%;
    }
    .paws {
      animation-name: hang;
      animation-range: entry 74% entry 84%;
    }
    .pupils {
      animation-name: look;
      animation-range: entry 84% entry 100%;
    }
  }
}
@keyframes from-left {
  from { translate: -100% 0; }
}
@keyframes from-right {
  from { translate: 100% 0; }
}
@keyframes from-bottom {
  from { translate: 0 100%; }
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
