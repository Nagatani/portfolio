<script lang="ts">
  import CatFace from "./_cat-face.svelte";

  const rump = "M200 110 C240 110 266 138 266 176 C266 212 240 236 200 236 C160 236 134 212 134 176 C134 138 160 110 200 110 Z";
  const chest = "M158 150 Q142 176 146 214 L150 250 H250 L254 214 Q258 176 242 150 Z";
  const kiji = "M-60 190 C-73 218 -82 246 -80 272 Q-78 289 -60 289 H-14 Q4 289 6 272 C8 246 -1 218 -14 190 Z";
</script>

<!--
  箱の中を探して、何もないのを確認するねこ（404 ページ用）。1 周 9 秒で繰り返す。
    のぞき込む → 頭から潜る → ごそごそ探す → 顔を出す → 「なにもない……」 → 首をかしげる
  キジトラは箱の横で見守っていて、飛び出してきたところで驚く。
  アニメーションがないときの見た目は、顔を出して「なにもない……」と言っている場面にしている。
-->
<svg class="cat" viewBox="-104 18 504 286" role="img" aria-label="段ボール箱の中を探して、何もないことを確認しているサビねこと、横で見守っているキジトラ">
  <defs>
    <clipPath id="cat-floor"><rect x="0" y="-40" width="400" height="325" /></clipPath>
    <clipPath id="cat-rump"><path d={rump} /></clipPath>
    <clipPath id="cat-chest"><path d={chest} /></clipPath>
    <clipPath id="kiji-body"><path d={kiji} /></clipPath>
  </defs>

  <!-- 輪郭。実線の上に、不揃いな破線を重ねて毛羽立たせる -->
  {#snippet ink(d: string)}
  <path class="ink" {d} /><path class="ink ink--fuzz" {d} /><path class="ink ink--hair" {d} />
  {/snippet}
  <!-- 前足。x は中心、y は上端 -->
  {#snippet paw(x: number, y: number, color: string)}
  {@const d = `M${x - 15} ${y} a15 14 0 0 1 30 0 v9 a15 13 0 0 1 -30 0 Z`}
  <path class={color} {d} />{@render ink(d)}
  <path class="line" d="M{x - 5} {y + 13} v7 M{x + 5} {y + 13} v7" />
  {/snippet}
  {#snippet foot(x: number, color: string)}
  {@const d = `M${x} 150 a18 22 0 0 1 0 44 a18 22 0 0 1 0 -44 Z`}
  <path class={color} {d} />{@render ink(d)}
  <ellipse class="pad" cx={x} cy="179" rx="8" ry="6.5" />
  <circle class="pad" cx={x - 9} cy="166" r="3.2" /><circle class="pad" cx={x} cy="162" r="3.2" /><circle class="pad" cx={x + 9} cy="166" r="3.2" />
  {/snippet}

  <ellipse class="floor" cx="200" cy="291" rx="125" ry="9" />

  <g class="box">
    <!-- 箱の奥側 -->
    <polygon class="box-inside" points="112,176 288,176 306,196 94,196" />
    <polygon class="box-flap" points="94,196 112,176 72,160 50,180" />
    <polygon class="box-flap" points="306,196 288,176 328,160 350,180" />

    <g clip-path="url(#cat-floor)">
      <!-- 潜っているときの、おしりとしっぽ -->
      <g class="rump">
        <g class="rump-wiggle">
          <g class="tail">
            <path class="tail-ink" d="M200 122 C190 88 238 86 230 50" />
            <path class="tail-ink tail-ink--fuzz" d="M200 122 C190 88 238 86 230 50" />
            <path class="tail-base" d="M200 122 C190 88 238 86 230 50" />
            <path class="tail-spots" d="M200 122 C190 88 238 86 230 50" />
            <circle class="sabi" cx="230" cy="50" r="13" />
          </g>
          <g clip-path="url(#cat-rump)">
            <path class="sabi" d={rump} />
            <path class="orange" d="M212 104 C246 112 240 146 268 158 L284 100 Z" />
            <path class="cream" d="M124 150 C152 140 172 160 162 184 C156 202 138 206 120 200 Z" />
            <path class="orange" d="M172 108 C190 116 192 138 176 146 C160 142 156 120 172 108 Z M206 168 C222 164 230 178 224 192 C212 200 200 186 206 168 Z" />
          </g>
          {@render ink(rump)}
          <g class="foot foot-left">{@render foot(152, "sabi")}</g>
          <g class="foot foot-right">{@render foot(248, "orange")}</g>
        </g>
      </g>

      <!-- 顔 -->
      <g class="head">
        <g clip-path="url(#cat-chest)">
          <path class="sabi" d={chest} />
          <path class="cream" d="M170 140 Q160 176 174 190 Q182 214 200 210 Q220 214 226 190 Q240 172 230 140 Z" />
          <path class="orange" d="M186 160 Q176 184 192 194 Q204 184 200 160 Z" />
        </g>
        {@render ink(chest)}
        <g class="head-tilt">
          <g transform="translate(120 38)"><CatFace kind="sabi" id="box-sabi" /></g>
        </g>
      </g>
    </g>

    <!-- 箱の手前側 -->
    <polygon class="box-front" points="94,196 306,196 296,290 104,290" />
    <polygon class="box-lid" points="94,196 306,196 314,222 86,222" />
    <!-- 箱には魚の絵。期待させておいて、中身はない -->
    <g class="fish">
      <path d="M172 254 Q196 234 222 254 Q196 274 172 254 Z M220 254 L238 243 V265 Z" />
      <circle cx="184" cy="251" r="2.5" />
    </g>

    <!-- 箱のふちにかけた前足 -->
    <g class="paws">
      {@render paw(164, 192, "sabi")}
      {@render paw(236, 192, "orange")}
    </g>
  </g>

  <!-- 横で見守るキジトラ -->
  <g class="kiji">
    <ellipse class="floor" cx="-37" cy="291" rx="58" ry="7" />
    <g class="kiji-tail">
      <path class="tail-ink kiji-tail-ink" d="M-68 276 C-98 270 -92 236 -84 218" />
      <path class="tail-ink kiji-tail-ink kiji-tail-ink--fuzz" d="M-68 276 C-98 270 -92 236 -84 218" />
      <path class="kiji-tail-base" d="M-68 276 C-98 270 -92 236 -84 218" />
      <path class="kiji-tail-stripe" d="M-68 276 C-98 270 -92 236 -84 218" />
    </g>
    <g clip-path="url(#kiji-body)">
      <path class="kiji-fur" d={kiji} />
      <path class="kiji-light" d="M-37 186 C-18 192 -20 230 -37 242 C-54 230 -56 192 -37 186 Z" />
      <path class="kiji-stripe" d="M-84 224 Q-72 222 -64 229 M-88 244 Q-74 241 -66 248 M-88 264 Q-76 261 -68 267 M10 224 Q-2 222 -10 229 M14 244 Q0 241 -8 248 M14 264 Q2 261 -6 267" />
    </g>
    {@render ink(kiji)}
    <path class="line" d="M-37 254 V287 M-59 252 Q-55 270 -58 287 M-15 252 Q-19 270 -16 287 M-51 281 v6 M-45 281 v6 M-29 281 v6 M-23 281 v6" />
    <g class="kiji-head">
      <g transform="translate(-103 99) scale(.82)"><CatFace kind="kiji" id="box-kiji" /></g>
    </g>
  </g>

  <!-- 飛び出したときに舞う、ほこり -->
  <g class="dust">
    <circle cx="118" cy="168" r="9" /><circle cx="136" cy="156" r="6" />
    <circle cx="284" cy="166" r="9" /><circle cx="268" cy="154" r="6" />
  </g>

  <g class="words" aria-hidden="true">
    <text class="question" x="278" y="84">？</text>
    <text class="rustle rustle-left" x="42" y="130">ごそ</text>
    <text class="rustle rustle-right" x="306" y="110">ごそ</text>
    <g class="bubble">
      <path d="M276 22 H380 Q392 22 392 34 V62 Q392 74 380 74 H292 L268 88 L276 70 Q264 72 264 60 V34 Q264 22 276 22 Z" />
      <text x="328" y="54" text-anchor="middle">なにもない……</text>
    </g>
  </g>
</svg>

<style>
.cat {
  /* 1周の長さ */
  --loop: 9s;
  display: block;
  width: 100%;
  max-width: 605px;
  margin: 0 auto;
  overflow: visible;
}

.floor { fill: rgba(0, 0, 0, 0.12);
}
/* 線と体の色は、_cat-face.svelte の顔と揃える */
.ink { fill: none; stroke: #1f1a18; stroke-width: 5; stroke-linejoin: round;
}
.ink--fuzz { stroke-width: 6.3; stroke-dasharray: 2.9 1.3 1.7 2.1 4.1 .9 2.3 1.6;
}
.ink--hair { stroke-width: 7.8; stroke-dasharray: .9 3.7 1.3 5.2 .7 2.9 1.1 4.4;
}
.line { fill: none; stroke: #1f1a18; stroke-width: 3; stroke-linecap: round;
}
.sabi { fill: #4b423d;
}
.orange { fill: #f0a65e;
}
.cream { fill: #f0d3a8;
}
.pad { fill: #f6b0a8;
}
.kiji-fur { fill: #c8a77d;
}
.kiji-light { fill: #f7e8cf;
}
.kiji-stripe { fill: none; stroke: #6a503c; stroke-width: 8; stroke-linecap: round;
}
/* しっぽは、太さの違う線を重ねて描く（輪郭、地の色、模様の順）。長毛のサビねこは太い */
.tail-ink, .tail-base, .tail-spots, .kiji-tail-base, .kiji-tail-stripe { fill: none; stroke-linecap: round;
}
.tail-ink { stroke: #1f1a18; stroke-width: 35;
}
.tail-ink--fuzz { stroke-width: 37.5; stroke-linecap: butt; stroke-dasharray: .9 3.7 1.3 5.2 .7 2.9 1.1 4.4;
}
.tail-base { stroke: #f0a65e; stroke-width: 26;
}
.tail-spots { stroke: #4b423d; stroke-width: 26; stroke-linecap: butt; stroke-dasharray: 12 14 14 16 60;
}
.kiji-tail-ink { stroke-width: 20;
}
.kiji-tail-ink--fuzz { stroke-width: 22.5; stroke-linecap: butt; stroke-dasharray: .9 3.7 1.3 5.2 .7 2.9 1.1 4.4;
}
.kiji-tail-base { stroke: #c8a77d; stroke-width: 11;
}
.kiji-tail-stripe { stroke: #6a503c; stroke-width: 11; stroke-linecap: butt; stroke-dasharray: 0 14 7 9 7 9 7 9 30;
}

.box-inside { fill: #7d5a35;
}
.box-front { fill: #cda06a;
}
.box-lid { fill: #dcb380;
}
.box-flap { fill: #dcb380;
}
/* 箱も、ねこと同じ太い線で囲む */
.box-inside, .box-front, .box-lid, .box-flap { stroke: #1f1a18; stroke-width: 4.5; stroke-linejoin: round;
}
.fish {
  fill: none;
  stroke: #8a6339;
  stroke-width: 2.5;
  stroke-linejoin: round;
  circle { fill: #8a6339; stroke: none;
  }
}
.dust { fill: #cfc6ba; opacity: 0;
}

.words text {
  font-family: 'BIZ UDGothic', sans-serif;
  fill: var(--title-color);
}
.question { font-size: 40px; font-weight: 700; opacity: 0;
}
.rustle { font-size: 26px; font-weight: 700; opacity: 0;
}
.bubble {
  path { fill: #fff; stroke: #1f1a18; stroke-width: 3.5; stroke-linejoin: round;
  }
  text { font-size: 16px;
  }
}

/* 回転・拡大の中心（viewBox の座標） */
.box { transform-origin: 200px 290px;
}
.rump { transform: translateY(180px);
}
.rump-wiggle { transform-origin: 200px 230px;
}
.tail { transform-origin: 200px 118px;
}
.foot-left { transform-origin: 150px 192px;
}
.foot-right { transform-origin: 250px 192px;
}
.head-tilt { transform-origin: 200px 165px;
}
/* 顔の部品の中の座標 */
.cat :global(.eyes) { transform-origin: 80px 84px;
}
.kiji-head { transform-origin: -37px 200px;
}
.kiji-tail { transform-origin: -66px 280px;
}
/* 止まっているときは、サビねこのほうを見ている */
.kiji-head :global(.pupils) { transform: translate(6px, -3px);
}
.dust, .dust circle { transform-box: fill-box; transform-origin: center;
}
.bubble { transform-origin: 268px 88px;
}

@media (prefers-reduced-motion: no-preference) {
  .box { animation: box var(--loop) linear infinite;
  }
  .head { animation: head var(--loop) ease-in-out infinite;
  }
  .head-tilt { animation: tilt var(--loop) ease-in-out infinite;
  }
  .head-tilt :global(.pupils) { animation: look var(--loop) ease-in-out infinite;
  }
  .head-tilt :global(.eyes) { animation: blink var(--loop) linear infinite;
  }
  .paws { animation: paws var(--loop) linear infinite;
  }
  .rump { animation: rump var(--loop) ease-in-out infinite;
  }
  .rump-wiggle { animation: wiggle .5s ease-in-out infinite alternate;
  }
  .tail { animation: wag .35s ease-in-out infinite alternate;
  }
  .foot-left { animation: kick .3s ease-in-out infinite alternate;
  }
  .foot-right { animation: kick .3s ease-in-out -.3s infinite alternate;
  }
  .kiji-head { animation: watch var(--loop) ease-in-out infinite;
  }
  .kiji-head :global(.pupils) { animation: follow var(--loop) ease-in-out infinite;
  }
  .kiji-head :global(.eyes) { animation: surprise var(--loop) linear infinite;
  }
  .kiji-tail { animation: sway 1.5s ease-in-out infinite alternate;
  }
  .question { animation: question var(--loop) ease-out infinite;
  }
  .rustle { animation: rustle var(--loop) linear infinite;
  }
  .rustle-right { animation-delay: .25s;
  }
  .dust { animation: dust var(--loop) ease-out infinite;
  }
  .bubble { animation: bubble var(--loop) ease-out infinite;
  }
}

@keyframes head {
  0%, 14% { transform: translateY(0); }
  18% { transform: translateY(-14px); }
  22.5%, 52.5% { transform: translateY(180px); }
  56% { transform: translateY(-20px); }
  59%, 100% { transform: translateY(0); }
}
@keyframes rump {
  0%, 22.5% { transform: translateY(180px); }
  26.5%, 48.5% { transform: translateY(0); }
  52%, 100% { transform: translateY(180px); }
}
@keyframes paws {
  0%, 19% { opacity: 1; }
  20%, 56% { opacity: 0; }
  57%, 100% { opacity: 1; }
}
@keyframes box {
  0%, 27% { transform: rotate(0); }
  29%, 33%, 37%, 41%, 45% { transform: rotate(-1.6deg); }
  31%, 35%, 39%, 43%, 47% { transform: rotate(1.6deg); }
  49%, 54% { transform: rotate(0) scaleY(1); }
  56% { transform: scaleY(1.04); }
  58%, 100% { transform: scaleY(1); }
}
@keyframes look {
  0%, 3% { transform: translate(0, 5px); }
  5%, 8% { transform: translate(-6px, 4px); }
  10%, 13% { transform: translate(6px, 4px); }
  15%, 52% { transform: translate(0, 5px); }
  58%, 100% { transform: translate(0, 0); }
}
@keyframes blink {
  0%, 64% { transform: scaleY(1); }
  65% { transform: scaleY(.2); }
  66%, 68% { transform: scaleY(1); }
  69% { transform: scaleY(.2); }
  70%, 100% { transform: scaleY(1); }
}
@keyframes tilt {
  0%, 74% { transform: rotate(0); }
  78%, 90% { transform: rotate(-12deg); }
  95%, 100% { transform: rotate(0); }
}
/* キジトラ: 箱をのぞこうと首を伸ばし、飛び出してきたら跳ねて、最後は一緒に首をかしげる */
@keyframes watch {
  0%, 24% { transform: none; }
  30%, 50% { transform: translate(9px, -5px) rotate(9deg); }
  55% { transform: translate(8px, -3px) rotate(8deg); }
  57.5% { transform: translate(-7px, -17px) rotate(-7deg); }
  62%, 74% { transform: none; }
  79%, 90% { transform: rotate(11deg); }
  95%, 100% { transform: none; }
}
@keyframes follow {
  0%, 18% { transform: translate(6px, -4px); }
  22%, 54% { transform: translate(6px, 3px); }
  57%, 100% { transform: translate(6px, -3px); }
}
@keyframes surprise {
  0%, 12% { transform: none; }
  13% { transform: scaleY(.2); }
  14%, 55% { transform: none; }
  57%, 62% { transform: scale(1.12, 1.5); }
  66%, 84% { transform: none; }
  85% { transform: scaleY(.2); }
  86%, 100% { transform: none; }
}
@keyframes sway {
  from { transform: rotate(-7deg); }
  to { transform: rotate(9deg); }
}
@keyframes wiggle {
  from { transform: rotate(-6deg); }
  to { transform: rotate(6deg); }
}
@keyframes wag {
  from { transform: rotate(-16deg); }
  to { transform: rotate(16deg); }
}
@keyframes kick {
  from { transform: rotate(-9deg) translateY(0); }
  to { transform: rotate(9deg) translateY(-7px); }
}
@keyframes question {
  0%, 3% { opacity: 0; transform: translateY(8px); }
  5%, 14% { opacity: 1; transform: translateY(0); }
  17%, 100% { opacity: 0; transform: translateY(-6px); }
}
@keyframes rustle {
  0%, 27% { opacity: 0; transform: translate(0, 0); }
  28%, 32% { opacity: 1; transform: translate(2px, -3px); }
  30%, 34% { opacity: 1; transform: translate(-2px, 2px); }
  36%, 37% { opacity: 0; transform: translate(0, 0); }
  38%, 42% { opacity: 1; transform: translate(2px, -3px); }
  40%, 46% { opacity: 1; transform: translate(-2px, 2px); }
  48%, 100% { opacity: 0; transform: translate(0, 0); }
}
@keyframes dust {
  0%, 53% { opacity: 0; transform: translateY(12px) scale(.6); }
  56% { opacity: .9; transform: translateY(0) scale(1); }
  66%, 100% { opacity: 0; transform: translateY(-22px) scale(1.4); }
}
@keyframes bubble {
  0%, 61% { opacity: 0; transform: scale(.6); }
  64% { opacity: 1; transform: scale(1.06); }
  66%, 94% { opacity: 1; transform: scale(1); }
  97%, 100% { opacity: 0; transform: scale(1); }
}
</style>
