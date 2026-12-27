<!--
  箱の中を探して、何もないのを確認するねこ（404 ページ用）。1 周 9 秒で繰り返す。
    のぞき込む → 頭から潜る → ごそごそ探す → 顔を出す → 「なにもない……」 → 首をかしげる
  アニメーションがないときの見た目は、顔を出して「なにもない……」と言っている場面にしている。
-->
<svg class="cat" viewBox="0 18 400 286" role="img" aria-label="段ボール箱の中を探して、何もないことを確認しているねこ">
  <defs>
    <clipPath id="cat-floor"><rect x="0" y="-40" width="400" height="325" /></clipPath>
    <clipPath id="cat-face"><ellipse cx="200" cy="122" rx="60" ry="48" /></clipPath>
    <clipPath id="cat-rump"><ellipse cx="200" cy="172" rx="64" ry="62" /></clipPath>
  </defs>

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
          <path class="tail" d="M200 118 C196 84 236 82 228 50 C225 38 212 36 208 46" />
          <ellipse class="fur" cx="200" cy="172" rx="64" ry="62" />
          <g clip-path="url(#cat-rump)">
            <path class="patch" d="M212 105 C240 118 236 150 262 158 L280 100 Z" />
            <path class="patch" d="M130 150 C156 150 164 176 152 200 L120 210 Z" />
          </g>
          <g class="foot foot-left">
            <ellipse class="fur-light" cx="150" cy="172" rx="17" ry="21" />
            <ellipse class="pad" cx="150" cy="178" rx="8" ry="7" />
            <circle class="pad" cx="141" cy="165" r="3" /><circle class="pad" cx="150" cy="161" r="3" /><circle class="pad" cx="159" cy="165" r="3" />
          </g>
          <g class="foot foot-right">
            <ellipse class="fur-light" cx="250" cy="172" rx="17" ry="21" />
            <ellipse class="pad" cx="250" cy="178" rx="8" ry="7" />
            <circle class="pad" cx="241" cy="165" r="3" /><circle class="pad" cx="250" cy="161" r="3" /><circle class="pad" cx="259" cy="165" r="3" />
          </g>
        </g>
      </g>

      <!-- 顔 -->
      <g class="head">
        <ellipse class="fur" cx="200" cy="200" rx="48" ry="56" />
        <g class="head-tilt">
          <path class="fur" d="M146 104 L144 48 Q146 42 152 46 L190 78 Z" />
          <path class="patch" d="M254 104 L256 48 Q254 42 248 46 L210 78 Z" />
          <path class="ear-inside" d="M154 88 L153 62 L173 79 Z" />
          <path class="ear-inside" d="M246 88 L247 62 L227 79 Z" />
          <ellipse class="fur" cx="200" cy="122" rx="60" ry="48" />
          <g clip-path="url(#cat-face)">
            <path class="patch" d="M204 70 C206 96 214 108 238 116 C250 122 254 138 270 140 L270 70 Z" />
            <path class="patch" d="M136 130 C156 132 160 150 172 172 L136 172 Z" />
            <ellipse class="fur-light" cx="200" cy="153" rx="27" ry="19" />
          </g>
          <g class="eyes">
            <ellipse class="eye" cx="175" cy="119" rx="14" ry="15" />
            <ellipse class="eye" cx="225" cy="119" rx="14" ry="15" />
            <g class="pupils">
              <ellipse class="pupil" cx="175" cy="119" rx="7" ry="10" />
              <ellipse class="pupil" cx="225" cy="119" rx="7" ry="10" />
              <circle class="glint" cx="178" cy="114" r="3" /><circle class="glint" cx="228" cy="114" r="3" />
            </g>
          </g>
          <path class="nose" d="M194 140 L206 140 L200 147 Z" />
          <path class="line" d="M200 147 V152 M200 152 Q194 158 188 153 M200 152 Q206 158 212 153" />
          <path class="line whiskers" d="M160 144 L122 138 M160 150 L122 154 M240 144 L278 138 M240 150 L278 154" />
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
      <path class="fur-light" d="M150 192 a14 13 0 0 1 28 0 v10 a14 11 0 0 1 -28 0 Z" />
      <path class="fur-light" d="M222 192 a14 13 0 0 1 28 0 v10 a14 11 0 0 1 -28 0 Z" />
      <path class="line" d="M160 203 v7 M168 203 v7 M232 203 v7 M240 203 v7" />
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
  max-width: 480px;
  margin: 0 auto;
  overflow: visible;
}

.floor { fill: rgba(0, 0, 0, 0.12);
}
.fur { fill: #4a3f3b;
}
.fur-light { fill: #f3e7d8;
}
.patch { fill: #c97b3d;
}
.ear-inside, .nose, .pad { fill: #e29a94;
}
.eye { fill: #e8cf5a;
}
.pupil { fill: #1d1a19;
}
.glint { fill: #fff;
}
.tail { fill: none; stroke: #4a3f3b; stroke-width: 18; stroke-linecap: round;
}
.line { fill: none; stroke: #2b2523; stroke-width: 2; stroke-linecap: round;
}
.whiskers { stroke: #b9aca0; stroke-width: 1.5;
}

.box-inside { fill: #7d5a35;
}
.box-front { fill: #cda06a;
}
.box-lid { fill: #dcb380;
}
.box-flap { fill: #dcb380;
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
  path { fill: #fff; stroke: #2c3e50; stroke-width: 2; stroke-linejoin: round;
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
.eyes { transform-origin: 200px 119px;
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
  .pupils { animation: look var(--loop) ease-in-out infinite;
  }
  .eyes { animation: blink var(--loop) linear infinite;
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
  65% { transform: scaleY(.08); }
  66%, 68% { transform: scaleY(1); }
  69% { transform: scaleY(.08); }
  70%, 100% { transform: scaleY(1); }
}
@keyframes tilt {
  0%, 74% { transform: rotate(0); }
  78%, 90% { transform: rotate(-12deg); }
  95%, 100% { transform: rotate(0); }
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
