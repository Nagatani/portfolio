<script lang="ts">
  import { focusHeading } from "../router";
  import Navigation from "./_navigation.svelte";
  // 右上のメニュー。項目を増やすときは、内容の近いグループに入れる
  const groups = [
    {
      title: 'つくる・書く',
      links: [
        ['/writing', '書いたもの'],
        ['/projects', 'つくったもの'],
        ['/books', '書籍']
      ]
    },
    {
      title: 'わたしのこと',
      links: [
        ['/about-programming', 'プログラミングのこと'],
        ['/about-part-time-instructor', '非常勤講師のこと'],
        ['/about-research-and-development', '研究・開発のこと']
      ]
    }
  ];
  // 最後に、ボタンの形で目立たせる項目
  const contact = ['/work', 'お仕事のご依頼'];
</script>

<a class="skip-link" href="#main" on:click|preventDefault={() => focusHeading()}>本文へ移動</a>
<Navigation {groups} {contact} />
<slot/>
