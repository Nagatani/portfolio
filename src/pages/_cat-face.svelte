<!--
  うちのねこの顔。404 ページとフッターで使う。
    sabi: 長毛のサビねこ。右目の上から目のまわりがオレンジ、左の頬から口元がクリーム色、鼻すじは黒
    kiji: キジトラ。額と頬のしま、明るい口元
  太い線と点の目で、らくがきのように描く。輪郭は、実線の上に不揃いな破線を重ねて毛羽立たせている。
  大きさは 160 x 134。<svg> の中に置く。
  目の動きは、使う側から .eyes（まばたき）と .pupils（視線）に付ける。
-->
<svelte:options namespace="svg" />

<script lang="ts">
  export let kind: "sabi" | "kiji";
  /** 同じページに何度置いても、切り抜きの id が重ならないようにするための名前 */
  export let id: string;

  const outlines = {
    // 頬の毛を広げて、長毛に見せる
    sabi: "M23 78 C21 64 25 55 29 47 L25 14 Q26 4 35 9 L61 31 Q80 26 99 31 L125 9 Q134 4 135 14 L131 47 C135 55 138 64 136 78 Q141 86 149 92 Q143 97 139 99 Q140 106 144 111 Q136 115 128 114 C117 126 100 130 80 130 C60 130 43 126 32 114 Q24 115 16 111 Q20 106 21 99 Q17 97 11 92 Q19 86 23 78 Z",
    kiji: "M20 84 C20 66 25 55 30 47 L27 15 Q28 5 37 10 L62 32 Q80 27 98 32 L123 10 Q132 5 133 15 L130 47 C135 55 140 66 140 84 C140 113 113 129 80 129 C47 129 20 113 20 84 Z"
  };
</script>

<g class="face {kind}">
  <defs>
    <clipPath id="{id}-face"><path d={outlines[kind]} /></clipPath>
  </defs>

  <g clip-path="url(#{id}-face)">
    <rect class="base" width="160" height="134" />
    {#if kind === "sabi"}
    <path class="cream" d="M0 92 C22 70 50 64 64 77 C70 84 67 91 73 95 C90 95 104 101 106 111 C107 122 96 134 80 136 H0 Z" />
    <path class="orange" d="M88 38 C99 30 120 41 125 60 C130 80 123 99 108 100 C95 100 91 89 93 77 C94 64 83 52 88 38 Z" />
    <path class="orange" d="M41 45 C48 36 63 40 64 51 C62 61 47 62 41 45 Z" />
    <path class="orange" d="M36 112 C47 107 59 113 60 122 L54 136 H28 Z" />
    {:else}
    <path class="light" d="M80 92 C98 90 112 101 110 116 C108 128 94 136 80 136 C66 136 52 128 50 116 C48 101 62 90 80 92 Z" />
    <path class="stripe" d="M80 26 V56 M63 28 Q62 42 67 52 M97 28 Q98 42 93 52 M16 76 Q28 74 38 80 M16 97 Q28 92 40 97 M144 76 Q132 74 122 80 M144 97 Q132 92 120 97" />
    {/if}
    <path class="ear-inside" d="M37 43 L35 20 L55 37 Q44 39 37 43 Z M123 43 L125 20 L105 37 Q116 39 123 43 Z" />
  </g>

  <path class="ink" d={outlines[kind]} />
  <path class="ink ink--fuzz" d={outlines[kind]} />
  <path class="ink ink--hair" d={outlines[kind]} />

  <g class="eyes">
    <g class="pupils">
      <ellipse cx="56" cy="84" rx="5" ry="6" />
      <ellipse cx="104" cy="84" rx="5" ry="6" />
    </g>
  </g>
  <path class="nose" d="M74 94 Q80 91 86 94 Q85 99 80 100 Q75 99 74 94 Z" />
  <path class="line" d="M80 99 V102 Q76 109 68 104 M80 102 Q84 109 92 104" />
  <path class="line" d={kind === "sabi" ? "M32 94 L0 87 M34 103 L1 104 M128 94 L160 87 M126 103 L159 104" : "M34 95 L6 88 M36 104 L8 107 M126 95 L154 88 M124 104 L152 107"} />
</g>

<style>
.face {
  --ink: #1f1a18;
}
.sabi .base { fill: #4b423d; }
.kiji .base { fill: #c8a77d; }
.orange { fill: #f0a65e; }
.cream { fill: #f0d3a8; }
.light { fill: #f7e8cf; }
.ear-inside { fill: #f6b0a8; }
.stripe { fill: none; stroke: #6a503c; stroke-width: 8; stroke-linecap: round; }
.ink { fill: none; stroke: var(--ink); stroke-width: 5; stroke-linejoin: round; }
/* 太さも間隔も違う、不揃いな破線を重ねると、線のふちが毛羽立って見える */
.ink--fuzz { stroke-width: 6.3; stroke-dasharray: 2.9 1.3 1.7 2.1 4.1 .9 2.3 1.6; }
.ink--hair { stroke-width: 7.8; stroke-dasharray: .9 3.7 1.3 5.2 .7 2.9 1.1 4.4; }
.pupils, .nose { fill: var(--ink); }
.line { fill: none; stroke: var(--ink); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
</style>
