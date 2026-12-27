# コンテンツの編集

## 記事（Markdownページ）を追加する

1. `src/pages/<slug>.md`を作成し、frontmatterを書く。ファイル名がそのままURL（`/<slug>`）になります。

   ```markdown
   ---
   title: About Something
   description: "ページの説明（見出し下に表示）"
   cover_image: /images/article/xxxx.jpg
   ---

   本文（Markdown）
   ```

   レイアウトは`svelte.config.js`のmdsvex設定により、`src/pages/_article.svelte`が自動で適用されます。
2. カバー画像をWebPに変換して`public/images/article/`に出力する（詳しくは下記「画像」を参照）。

   ```sh
   npm run image -- article ~/Downloads/photo.jpg <名前>
   ```

   frontmatterの`cover_image`には`/images/article/<名前>.webp`を指定します。
3. 必要に応じて導線を追加する。
   - トップページのカード: `src/pages/_posts.svelte`の`links`（パス、英題、和題、サムネイル、一言）。サムネイルには`/images/article/<名前>-thumb.webp`を指定します
   - ナビゲーションメニュー: `src/pages/_module.svelte`の`groups`のうち、内容の近いグループの`links`（パス、表示名）

### frontmatterの項目

| 項目 | 用途 |
| --- | --- |
| `title` | 記事タイトル。ページの`<title>`の先頭にも付きます |
| `description` | タイトル下に表示する説明 |
| `cover_image` | 記事上部のカバー画像のパス（`public/`からの絶対パス）。省略するとタイトルだけを表示します |
| `related` | 記事の後に載せる関連コンテンツ。`projects`（作品3件）、`books`（書籍）、`writing`（ブログの新着3件）、`posts`（記事カード）のどれか。省略すると何も載せません |

### Markdownページでコンポーネントを使う

mdsvexにより、Markdown内で`<script>`を書いてSvelteコンポーネントを使えます（例: `work.md`のメールボタン）。

```markdown
<script>
  import MailButton from "./_mail-button.svelte";
</script>

<MailButton subject="件名" body="本文" />
```

## お仕事のご依頼・プライバシーポリシー

- `src/pages/work.md`: 対応できるお仕事、お受けできないお仕事、お引き受けの条件、依頼時に伝えてほしい項目、料金の目安。メールボタンの本文テンプレートは同じファイルの`<script>`内の`body`で定義しています。依頼項目を変えるときは、本文の一覧と`body`の両方を更新してください。
- `src/pages/privacy-policy.md`: 個人情報の取り扱い。アクセス解析やフォームなど、閲覧者の情報を扱う仕組みを追加したときは、内容を見直して「制定日」の下に改定日を追記してください。

## 書いたもの・つくったもの・最近の活動

`/writing`、`/projects`とトップページの一覧は、`src/data/portal.json`を表示しています。
このファイルは`npm run fetch`で生成するため、直接編集しません。公開サイトの内容は毎日の定期実行で更新されます（[deployment.md](deployment.md#ブログと作品の自動更新)を参照）。

表示する対象は`src/data/portal-sources.json`で指定します。

| 項目 | 内容 |
| --- | --- |
| `feeds` | ブログのフィード（RSS 2.0またはAtom）。`name`が記事の横に表示される |
| `feeds[].site` / `label` / `description` | トップページに表示する、ブログのURL・種類・説明 |
| `projects` | 載せる作品。並び順がそのまま表示順になり、トップページには先頭の6件が載る |
| `projects[].repo` | GitHubの公開リポジトリ（`Nagatani/xxx`）。非公開のものは、下の「リポジトリが非公開の作品」の書き方にする |
| `projects[].url` | GitHubに設定したWebサイトの代わりに開くURL（省略可） |
| `projects[].description` | GitHubの説明文の代わりに表示する文（省略可） |
| `activity.limit` | 「最近さわっているもの」に載せる件数 |
| `activity.exclude` | 「最近さわっているもの」に載せないリポジトリ名 |

「最近さわっているもの」は、公開リポジトリをpushの新しい順に並べたものです（フォークとアーカイブ済みは除く）。
説明文はGitHubのリポジトリの説明（Description）です。`projects`にも載せている作品は「最近つくって公開しているもの」と同じ説明を使い、説明がなければ名前だけを表示します。

作品のリンク先は、GitHubのリポジトリに設定したWebサイトのURLです。未設定ならリポジトリを開きます。
言語の割合は、GitHubのLanguagesと同じ集計（ファイルのバイト数）です。5番目以降と1%未満の言語は「その他」にまとめます。

言語の色は`src/language-colors.ts`の`registered`に登録しています。登録していない言語には、予備の色（`fallback`）を作品の並び順に割り当てるので、新しい言語が増えても設定は要りません。
予備の色は、作品の並びや言語が変わると入れ替わることがあります。色を固定したい言語は`registered`に追加してください。

### リポジトリが非公開の作品

リポジトリは非公開でも、公開しているサービスは`repo`を書かずに登録します。GitHubには問い合わせず、書いた内容だけを表示します。
カードの「GitHub」のリンクは「ソースは非公開」に変わります。

```json
{
  "name": "サービス名",
  "url": "https://example.com/",
  "description": "何ができるサービスか",
  "languages": { "TypeScript": 80, "CSS": 20 }
}
```

- `name`、`url`（`https`のみ）、`description`は必須です。
- `languages`は省略できます。言語ごとの量の比で割合を計算するので、合計は100でなくてもかまいません。`gh api repos/Nagatani/<リポジトリ名>/languages`の結果をそのまま貼ることもできます。
- このファイルは公開リポジトリにあるため、公開したくないリポジトリ名やURLは書かないでください。

### 反映する

変更したら`npm run fetch`を実行し、更新された`portal.json`もコミットしてください。
認証なしではGitHub APIを1時間に60回までしか使えず、1回の実行で約50回使います。繰り返し実行するときは、`GITHUB_TOKEN=$(gh auth token) npm run fetch`のようにトークンを渡してください。

## 書籍

`/books`とトップページの書籍の一覧は`src/data/books.json`に直接書きます。

| 項目 | 内容 |
| --- | --- |
| `released` | 発売日（`YYYY-MM-DD`）。前日までは「発売予定」、当日からは「発売」と表示する。空にすると「執筆中」と表示する |
| `links` | リンクの一覧 |

## トップページを編集する

トップページ（`src/pages/index.svelte`）は以下の部品を上から順に並べています。

| 部品 | 内容 |
| --- | --- |
| `_hero.svelte` | 背景画像とキャッチコピー |
| `_lead.svelte` | 自己紹介文（縦書き） |
| `_paper.svelte` | 名刺セクション（`_namecard.svelte`を表示） |
| `_portal.svelte` | 最近書いたもの（5件）、書籍、最近つくって公開しているもの（6件）、最近さわっているもの（8件） |
| `_posts.svelte` | 記事カード一覧 |
| `_footer.svelte` | フッター |

連絡先やSNSのリンクは`_namecard.svelte`にあります。

## スタイル

- 色・余白・幅などのデザイントークンは`src/style/variables.css`のCSSカスタムプロパティで管理しています。
- グローバルスタイル（`src/style/index.css`）は`src/main.ts`でimportしています。
- カードの見た目とマウスを乗せたときの動きは`src/style/card.css`にまとめ、ブログへのリンク・作品・記事のカードで共有しています。
- カードは机に並べた紙に見立て、CSSの`random()`で1枚ずつ傾き・位置・紙の色を少し変えています（開くたびに変わります）。対応していないブラウザでは、`nth-child`で決めた角度と同じ紙の色を使います。
- カードの文字はコマンドに見立てています。記事は`cat`と`echo`、ブログは`curl -I`で確かめて`open`、作品は`file`で確かめて実行、という流れです。プロンプトなどの飾りには`aria-hidden`を付け、読み上げられないようにします。CSSの`content`で足す飾りは、`content: "→ " / ""`のように、読み上げる文字を空にします。
- コンポーネント固有のスタイルは各`.svelte`ファイル内の`<style>`に、標準のCSSで書きます。入れ子は使えますが、Sassの`&__name`のような書き方と`//`のコメントは使えません。
- フォントは`index.html`でGoogle Fonts（Azeret Mono / BIZ UDGothic / BIZ UDPMincho）を読み込んでいます。

## 見出しと読み上げ

- 見出しは文字の大きさではなく、内容の段階で選びます。`h1`はページに1つだけで、記事の本文は`##`から始め、段階を飛ばしません。
- 余白のために`<br>`を入れず、CSSで調整します。
- 内容を伝える画像には`alt`に説明を書き、飾りの画像は`alt=""`にします。記事のカバーとカードの写真は飾りとして扱っています。
- 見た目の文字だけでは区別できないリンク（XとGitHubの`@Nagatani`など）には、`aria-label`で名前を付けます。

`tests/accessibility.test.js`が、見出しの順序や名前のないリンクなどを確認します。

## LLMに読ませる概要

LLMの多くはJavaScriptを実行しないため、サイトの画面を読めません。代わりに短い概要を用意し、次の2か所に同じ内容を出力しています。

- `/llms.txt`（Markdown）
- `index.html`の本文（HTML）。どのURLでも同じ`index.html`が返るため、JavaScriptなしではどのページでもこの概要が見えます。通常の画面では、表示する前に取り除きます

文章は`src/data/llms.json`で編集します。書籍・作品・ブログの一覧は、サイトと同じデータからビルド時に作ります（`scripts/llms-text.mjs`）。
詳しい内容は人がサイトで見る方針なので、リンク先はサイト内のページだけにしています。メールアドレス、料金、依頼時の項目、SNSのアカウントは載せません（テストでも確認しています）。

ブラウザーを操作するAIなど、JavaScriptを実行する相手には、通常の画面が見えます。

## SNSで共有したときの表示（OGP）

`index.html`にサイト共通のOGP（タイトル、説明文、画像）を設定しています。
SNSのクローラーはJavaScriptを実行しないため、どのページを共有しても同じ内容が表示されます。

| 項目 | 設定場所 |
| --- | --- |
| 説明文 | `index.html`の`description`と`og:description`（2か所とも同じ文章にする） |
| 画像 | `public/images/ogp.jpg`（1200×630） |
| Xのアカウント | `index.html`の`twitter:site` |

OGP画像は`scripts/generate-ogp.mjs`で、トップページの背景画像にキャッチコピーなどを重ねて生成しています。

```sh
node scripts/generate-ogp.mjs public/images/tome.webp public/images/ogp.jpg
```

文字の描画にmacOSのフォント（ヒラギノ明朝、Menlo）を使うため、macOSで実行してください。
画像を差し替えたあとは、SNS側のキャッシュが残ることがあるため、ファイル名を変える（例: `ogp-2.jpg`）と確実に反映されます。

## 画像

`public/`以下に置いたファイルは、ビルド時にそのまま`dist/client/`へコピーされ、`/images/...`のような絶対パスで参照できます。

### 画像の変換（`npm run image`）

表示速度のため、画像はWebPに変換し、表示サイズに合わせて縮小してから置きます。
変換には`scripts/optimize-image.mjs`（`sharp`を使用、品質75）を使います。

| コマンド | 出力 |
| --- | --- |
| `npm run image -- article <元画像> <名前>` | `public/images/article/<名前>.webp`（幅1600px、記事カバー用）と`<名前>-thumb.webp`（幅800px、カード用） |
| `npm run image -- <元画像> <出力先.webp> <最大幅px>` | 指定した幅で1枚出力（元画像より大きくはしません） |

元画像（カメラやUnsplashのJPEGなど）はリポジトリに置かず、変換後のWebPだけをコミットします。

Unsplashの写真は、クレジットの表示が不要なので載せていません。出典を後から確かめられるよう、ファイル名に撮影者名と写真のIDを残します（`<撮影者>-<ID>-unsplash`）。
カードのないページ（`/projects`、`/writing`、`/books`、`/work`）の表紙は、幅1600pxの1枚だけを置いています。

`uchinoko.webp`は、自分で撮ったうちのねこの写真です。明るさと色を整え、カード用は顔が切れないよう、上端に合わせて16:9に切り抜いています（`npm run image`で作り直すと、この調整は失われます）。

### 画像ごとのサイズの目安

| 用途 | 幅 | 例 |
| --- | --- | --- |
| 記事カバー | 1600px | `article/*.webp` |
| トップページのカード | 800px | `article/*-thumb.webp` |
| 全画面の背景 | 1920〜2400px | `tome.webp`、`bg.webp` |
| 名刺の写真 | 400px | `author.webp` |
| SNSアイコン | 120px | `tw_prof.webp`、`gh_prof.webp` |

### `<img>`タグの書き方

- 最初の画面に表示されない画像には`loading="lazy" decoding="async"`を付け、スクロールしたときに読み込みます。
- 記事カバーのように最初に目に入る画像には`fetchpriority="high"`を付けます。
- `width`と`height`を指定し、読み込み時のレイアウトのずれを防ぎます。
