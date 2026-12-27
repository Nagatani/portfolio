<script>
  import { isActive } from "../router";
  export let groups;
  export let contact;

  let open = false;
  let trigger;

  const toggle = () => (open = !open);
  const close = () => (open = false);

  function onKeydown(e) {
    if (!open || e.key !== 'Escape') return;
    close();
    // 閉じるとメニューの中は選べなくなるため、開いたボタンに戻す
    trigger.focus();
  }
</script>

<svelte:window on:keydown={onKeydown} />

<header class="navbar" class:navbar--open={open}>
  <div class="logo-container">
    <a class="logo" href="/" on:click={close}>
      <span class="logo__text">
        @Nagatani
      </span>
      <span class="logo__description" aria-hidden="true">
        $ echo 'Hello, World!!'
      </span>
    </a>
  </div>

  <!-- メニューを開いている間、外側のクリックで閉じるための透明な面 -->
  <div class="menu-backdrop" aria-hidden="true" on:click={close}></div>

  <nav aria-label="メインメニュー">
  <!-- 開いたあと、Tab キーでそのままメニューへ進めるよう、メニューより先に置く -->
  <button
    class="menu-trigger"
    type="button"
    aria-expanded={open}
    aria-controls="global-menu"
    aria-label="メニュー"
    bind:this={trigger}
    on:click={toggle}
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

  <!--
    右上に角だけのぞいている紺色の紙。メニューはこの紙に「書かれて」いて、
    開くと紙ごと左下へ滑り込んでくる。
  -->
  <div class="menu-paper">
    <div id="global-menu" class="menu-inner" inert={!open}>
      {#each groups as { title, links }, i (title)}
      <p class="menu-inner__title" id="menu-group-{i}">{title}</p>
      <ul aria-labelledby="menu-group-{i}">
        {#each links as [path, name] (path)}
        <li>
          <a href={path} class:active={$isActive(path)} aria-current={$isActive(path) ? 'page' : undefined} on:click={close}>{name}</a>
        </li>
        {/each}
      </ul>
      {/each}
      <a class="menu-inner__contact" href={contact[0]} class:active={$isActive(contact[0])} aria-current={$isActive(contact[0]) ? 'page' : undefined} on:click={close}>{contact[1]}</a>
    </div>
  </div>

  </nav>
</header>

<style>
.navbar {
  /* 紙の大きさ（中心から角までの距離）。画面をすべて覆えるよう十分大きくする */
  --paper-r: 220vmax;
  /* 紙の傾き。左（反時計回り）へ45度。メニューの文字も一緒に傾く */
  --paper-angle: -45deg;
  /* メニューの文字の大きさと1行の高さ。下の位置と紙の大きさも、これに合わせて変わる。
     項目を増やして画面からはみ出すときは、文字の大きさか行の高さを小さくする */
  --menu-size: min(24px, 100vh / 26.5);
  --menu-row: 2em;
  /* メニューの中心の位置（画面の右端からと、上端からの距離） */
  --menu-x: max(var(--menu-size) * 14.5, 24vw);
  --menu-y: calc(var(--menu-size) * 14);
  /* 画面の角からのぞいている三角形の辺の長さ（閉じているとき／開いているとき） */
  --paper-peek: 220px;
  --paper-open: calc(var(--menu-x) + var(--menu-y) + var(--menu-size) * 13.5);

  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  max-width: 100%;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  z-index: 9999;
  pointer-events: none;

  .logo {
    text-decoration: none;
    color: var(--bg-color) !important;
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    pointer-events: all;
    display: flex;
    flex-direction: column;
    padding-left: 1rem;
    transform: rotate(-10deg);
    position: relative;
    z-index: 5;
    text-shadow: 1px -1px 0 #ffffff33;
  }
  .logo__text {
    font-size: 1.6rem;
    line-height: 1;
  }
  .logo__description {
    font-size: .8rem;
  }

  &::before {
    content: "";
    position: absolute;
    pointer-events: none;
    top: 0;
    left: 0;
    width: 100vw;
    max-width: 100%;
    height: 140px;
    background: #2c3e50;
    z-index: -3;
    transform: skewY(-10deg);
    transform-origin: top left;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  }
  &::after {
    content: "";
    position: absolute;
    pointer-events: none;
    top: 0;
    left: 0;
    max-width: 100%;
    width: 100vw;
    height: 120px;
    background: #fff;
    z-index: -2;
    transform: skewY(12deg);
    transform-origin: top right;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  }
}

/* 紺色の紙：45度傾けた大きな正方形の中心を、画面右上の角から斜め外側へずらして置く。
   中心のずらし量 k に対して、画面にのぞく三角形の辺の長さは (paper-r - 2k) になる。
   左へ45度傾けると、紙の「左の辺」が画面の左下を向く。メニューはこの辺に沿って書く。 */
.menu-paper {
  --peek: var(--paper-peek);
  --k: calc((var(--paper-r) - var(--peek)) / 2);
  --side: calc(var(--paper-r) * 1.41422);

  position: fixed;
  top: calc(var(--side) / -2);
  right: calc(var(--side) / -2);
  width: var(--side);
  height: var(--side);
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0) 6%),
    #2c3e50;
  box-shadow:
    0 3px 6px rgba(0, 0, 0, 0.16),
    0 3px 6px rgba(0, 0, 0, 0.23);
  transform: translate(var(--k), calc(var(--k) * -1)) rotate(var(--paper-angle));
  /* 閉じるときは素早く引っ込める */
  transition:
    transform .45s cubic-bezier(.55, 0, .7, .2),
    box-shadow .45s;
}

.menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: -4;
  display: none;
  pointer-events: all;
}

.menu-trigger {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 6;
  width: 50px;
  height: 44px;
  margin: 1rem;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  pointer-events: all;
  transition: transform .4s;

  span {
    position: absolute;
    left: 0;
    width: 100%;
    height: 4px;
    background-color: #fff;
    border-radius: 4px;
    transition: all .4s;
  }
  span:nth-of-type(1) {
    top: 0;
  }
  span:nth-of-type(2) {
    top: 20px;
  }
  span:nth-of-type(3) {
    bottom: 0;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 6px;
    border-radius: 4px;
  }
}

/* 閉じているときにボタンへ乗せると、紙の角が少しめくれて出てくる */
.navbar:not(.navbar--open):has(.menu-trigger:hover) .menu-paper {
  --peek: calc(var(--paper-peek) + 16px);
  transition: transform .3s ease-out;
}

/* 紙に書かれたメニュー。開いたときに、中心が menu-x と menu-y の位置に来るように置く
   （画面の角からの距離を、45度傾いた紙の上での位置に直している）。
   紙と一緒に傾いているので、文字は右上がりに読み、項目は右下へ向かって並ぶ。 */
.menu-inner {
  position: absolute;
  top: calc(50% + (var(--menu-y) - var(--menu-x)) * .7071);
  left: calc((var(--paper-open) - var(--menu-x) - var(--menu-y)) * .7071);
  transform: translate(-50%, -50%);
  font-size: var(--menu-size);
  pointer-events: none;
  /* 閉じたあと、紙が引っ込み終わってから見えなくする */
  visibility: hidden;
  transition: visibility 0s .45s;
  font-family: 'BIZ UDPMincho', serif;

  .menu-inner__title {
    color: var(--light-070);
    font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
    font-size: .7em;
    font-weight: normal;
    line-height: 1.6;
    margin: 0;
    padding: 0 0 .35em;
    border-bottom: 1px dashed var(--light-030);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: .25em 0 .9em;
  }

  li {
    margin: 0;
  }

  a {
    /* 文字だけでなく、行全体を押せるようにする */
    display: block;
    line-height: var(--menu-row);
    color: var(--bg-color);
    text-decoration: none;
    white-space: nowrap;

    &:focus-visible {
      outline: 2px solid var(--bg-color);
      outline-offset: 2px;
      border-radius: 4px;
    }
    &:hover,
    &:focus-visible,
    &.active {
      text-decoration: underline;
      text-underline-offset: .3em;
    }
  }

  li a {
    /* content の / の後ろは読み上げる文字。飾りなので空にする */
    &::before {
      content: "→";
      content: "→" / "";
      display: inline-block;
      margin-right: .5em;
      color: var(--light-030);
      transition: transform .25s ease-out, color .25s;
    }
    /* 選ぼうとしている項目の矢印が、明るくなって前に進む */
    &:hover::before,
    &:focus-visible::before {
      color: var(--bg-color);
      transform: translateX(.3em);
    }
    &.active::before {
      color: var(--bg-color);
    }
  }

  .menu-inner__contact {
    width: fit-content;
    margin-top: .3em;
    padding: 0 1.2em;
    border: 1px solid var(--light-070);
    border-radius: 999px;
    transition: background-color .25s, color .25s;

    &:hover,
    &:focus-visible {
      background: var(--bg-color);
      color: #2c3e50;
      text-decoration: none;
      /* サイト共通の、リンクを薄くする指定を打ち消す */
      opacity: 1;
    }
    &:focus-visible {
      border-radius: 999px;
    }
  }
}

/* ---- 開いているとき ---- */
.navbar--open {
  .menu-paper {
    --peek: var(--paper-open);
    box-shadow:
      0 10px 20px rgba(0, 0, 0, 0.19),
      0 6px 6px rgba(0, 0, 0, 0.23);
    /* 開くときは、勢いよく滑り込んでふわっと止まる */
    transition:
      transform .7s cubic-bezier(.16, 1, .3, 1),
      box-shadow .7s;
  }

  .menu-backdrop {
    display: block;
  }

  .menu-inner {
    pointer-events: all;
    visibility: visible;
    transition: visibility 0s;
  }

  .menu-trigger {
    transform: rotate(135deg);

    span:nth-of-type(1),
    span:nth-of-type(3) {
      width: 20px;
    }
    span:nth-of-type(1) {
      transform: translate(-1px, 13px) rotate(-45deg);
    }
    span:nth-of-type(3) {
      transform: translate(-1px, -13px) rotate(45deg);
    }
  }
}

/* 白い紙がロゴの文字にかかる幅では、白い紙を紺の紙の後ろに回す */
@media screen and (max-width: 800px) {
  .navbar::after {
    z-index: -4;
  }
}

@media screen and (max-width: 650px) {
  .navbar {
    --paper-peek: 128px;
    /* スマホでは画面全体を覆う */
    --paper-open: calc(100vw + 100vh);
    /* 紙が画面全体を覆うので、メニューは画面の中央に置く。
       斜めに書くと横幅を取るため、文字の大きさは画面の幅に合わせる */
    --menu-size: min(24px, 4.6vw, 100vh / 22);
    --menu-row: 1.9em;
    /* 左端に来る小見出しのほうが張り出すので、わずかに右へ寄せて左右の余白を揃える */
    --menu-x: 48.5vw;
    --menu-y: 52vh;

    .logo {
      padding: 0;
    }
    /* 幅の狭い画面では、メニューのボタンに重ならないように文字を小さくする */
    .logo__text {
      font-size: min(1.6rem, 8.6vw);
    }
    .logo__description {
      font-size: min(.8rem, 4.3vw);
    }
    &::before {
      height: 120px;
    }
  }

  .menu-trigger {
    /* ロゴと窮屈にならないよう、画面の角に寄せる */
    top: 20px;
    right: 20px;
    margin: 0;
    width: 32px;
    height: 28px;

    /* 見た目より広く、指で押しやすい大きさ（52 x 48px）で反応させる */
    &::after {
      content: "";
      position: absolute;
      inset: -10px;
    }

    span:nth-of-type(2) {
      top: 12px;
    }
  }

  .navbar--open .menu-trigger {
    span:nth-of-type(1) {
      transform: translate(-1px, 5px) rotate(-45deg);
    }
    span:nth-of-type(3) {
      transform: translate(-1px, -5px) rotate(45deg);
    }
  }
}

/* 動きを減らす設定の環境では、アニメーションをほぼ無くす */
@media (prefers-reduced-motion: reduce) {
  .menu-paper,
  .navbar--open .menu-paper,
  .menu-trigger,
  .menu-trigger span {
    transition-duration: .01s !important;
  }
  .menu-inner {
    transition-delay: 0s !important;
  }
  .menu-inner a,
  .menu-inner a::before {
    transition: none !important;
  }
  .menu-inner li a::before {
    transform: none !important;
  }
}
</style>
