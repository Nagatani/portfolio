# アーキテクチャ

## 技術スタック

| 用途 | 使用技術 |
| --- | --- |
| UIフレームワーク | [Svelte 5](https://svelte.dev/)（TypeScript） |
| ルーティング | `src/router.ts`（自作。`src/pages/`のファイル名をそのままURLにする） |
| Markdownページ | [mdsvex](https://github.com/pngwn/MDsveX)（`.md`をSvelteコンポーネントとして扱う） |
| スタイル | 標準のCSS（入れ子を使用。古いブラウザ向けの展開はViteが行う） |
| ビルド・開発サーバー | [Vite 8](https://vite.dev/) |
| ホスティング | Firebase Hosting |
| CI/CD | GitHub Actions |

サーバーサイドの処理はなく、ビルドした静的ファイルをFirebase Hostingで配信するSPA（シングルページアプリケーション）です。

## ディレクトリ構成

```
.
├── .github/workflows/ci.yml    # PR でチェック＆ビルド、master への push でデプロイ
├── .node-version               # 使用する Node.js のバージョン（ローカル・CI 共通）
├── docs/                       # このドキュメント
├── firebase.json               # Hosting 設定（dist/client を配信、全パスを index.html へリライト）
├── .firebaserc                 # Firebase プロジェクト指定
├── index.html                  # エントリ HTML（OGP・meta、Google Fonts、src/main.ts の読み込み）
├── vite.config.js              # Vite 設定
├── svelte.config.js            # Svelte 設定（preprocess、mdsvex）
├── tsconfig.json
├── dist/client/                # ビルド出力先 ※gitignore
├── scripts/                    # ブログ・作品情報の取得（fetch-portal.mjs）、LLM 向けの概要の生成（llms-text.mjs）、画像変換（optimize-image.mjs）、OGP 画像生成（generate-ogp.mjs）
├── tests/                      # node:test によるテスト（development.md を参照）
├── public/                     # 静的ファイル（ビルド時にそのまま dist/client へコピー）
│   ├── images/                 # 画像（記事カバー、背景、プロフィール等）
│   └── manifest.json / robots.txt / favicon.png / 404.svg
└── src/
    ├── main.ts                 # エントリポイント（グローバル CSS を読み込み、App を body にマウント）
    ├── App.svelte              # 共通レイアウトの中に、表示中のページを描画
    ├── router.ts               # ルーター（URL とページの対応、ページ間の移動、スクロール位置の復元）
    ├── data/                   # ブログ・作品の取得対象（portal-sources.json）と取得結果（portal.json）、書籍（books.json）、LLM 向けの概要（llms.json）
    ├── language-colors.ts      # 作品で使っている言語の色（登録済みの色と、未登録の言語への割り当て）
    ├── release.ts              # 書籍の発売状況（執筆中・発売予定・発売）の表示
    ├── pages/                  # ルーティング対象（下記参照）
    └── style/                  # グローバル CSS（index.css から各ファイルを @import）
```

## 処理の流れ

1. ブラウザが`index.html`を読み込み、`src/main.ts`が実行される。
2. `main.ts`がグローバルCSS（`src/style/index.css`）を読み込み、`App.svelte`を`<body>`にマウントする。
3. `App.svelte`が`src/router.ts`を開始し、URLに対応する`src/pages/`内のコンポーネントを表示する。
4. 全ページ共通で`_module.svelte`（ナビゲーション）が外側に描画される。

## ルーティング（`src/pages/`）

ファイル名がそのままURLになります。ページを追加するときに、ルートを登録する必要はありません。
**`_`で始まるファイルはページにならず**、レイアウトや部品として使われます。

| ファイル | 役割 |
| --- | --- |
| `index.svelte` | トップページ`/`（Hero → Lead → Paper → Portal → Posts → Footer） |
| `about-programming.md` | `/about-programming`（プログラミングのこと） |
| `about-part-time-instructor.md` | `/about-part-time-instructor`（非常勤講師のこと） |
| `about-research-and-development.md` | `/about-research-and-development`（研究・開発のこと） |
| `writing.svelte` | `/writing`（ブログに書いたものの一覧） |
| `projects.svelte` | `/projects`（つくったものの一覧） |
| `books.svelte` | `/books`（書籍の一覧） |
| `work.md` | `/work`（お仕事のご依頼。メールボタンで依頼項目入りのメールを作成） |
| `privacy-policy.md` | `/privacy-policy`（プライバシーポリシー） |
| `[...404].svelte` | 存在しないURLを開いたときのページ |
| `_empty-box-cat.svelte` | 404ページの、箱の中を探すサビねこと、横で見守るキジトラのアニメーション（SVGとCSSのみ） |
| `_cat-face.svelte` | うちのねこ2匹（サビねことキジトラ）の顔。404ページとフッターで使用 |
| `_module.svelte` | 全ページ共通レイアウト（ナビゲーションのリンク一覧を定義） |
| `_article.svelte` | mdsvexの記事レイアウト（frontmatterの`title` / `description` / `cover_image` / `related`を使用）。`wide`を付けると横幅を全部使う（`/projects`）。記事の右下に小さい名刺を重ね、その後に関連コンテンツを載せる |
| `_related.svelte` | 記事の後に載せる関連コンテンツ（作品・書籍・ブログの新着・記事カード） |
| `_navigation.svelte` | 固定ヘッダーとハンバーガーメニュー。メニューは左へ45度傾いた紺色の紙に書かれていて、開くと紙ごと右上から左下へ滑り込む。リンクのクリック・Escキー・外側のクリックで閉じる。傾きや大きさは冒頭のCSS変数（`--paper-angle`など）で調整 |
| `_hero.svelte` / `_lead.svelte` / `_paper.svelte` | トップページの各セクション |
| `_portal.svelte` | トップページの「最近書いたもの」「書籍」「最近つくって公開しているもの」「最近さわっているもの」 |
| `_writing-list.svelte` / `_project-list.svelte` / `_book-list.svelte` / `_activity-list.svelte` | ブログ記事・作品・書籍・最近の活動の一覧。トップと各一覧ページで使用 |
| `_blog-links.svelte` | トップページの、各ブログへのリンクと説明 |
| `_language-bar.svelte` | 作品で使っている言語の割合（言語ごとの色は`src/language-colors.ts`で定義） |
| `_posts.svelte` | 記事カード一覧。トップと、記事の関連コンテンツで使用 |
| `_namecard.svelte` | 名刺（連絡先・SNSリンク）。トップと記事ページで使用（記事では`small`で小さくする） |
| `_footer.svelte` | フッター（お仕事のご依頼・プライバシーポリシーへのリンク）。スクロールに合わせて白と紺の紙が重なり、最後にねこが2匹、顔を出す。動きはCSSのスクロール連動アニメーション（`animation-timeline`）だけで付けていて、未対応のブラウザでは重なり終わった状態で表示する |
| `_mail-button.svelte` | 件名・本文入りのメール作成画面を開くボタン（`work.md`で使用） |

`src/router.ts`は次の処理をします。

- `import.meta.glob`でページの一覧を作り、開いたページのファイルだけを読み込む
- サイト内のページへのリンク（通常の`<a href="/...">`）を、再読み込みなしで切り替える。修飾キー付きのクリック、`target`や`download`のあるリンク、`#`付きのリンク、ページ以外へのリンクはブラウザに任せる
- 「戻る」「進む」「再読み込み」で、元のスクロール位置に戻す
- デプロイでファイルが入れ替わり、ページを読み込めないときは、サイトごと読み込み直す

表示中のページへのリンクかどうかは、`isActive`で判定できます（`_navigation.svelte`を参照）。
パラメーター付きのURL（`/posts/[id]`など）には対応していません。

## SPAとしての配信

`firebase.json`で全パスを`/index.html`にリライトしています。
そのため`/about-programming`などに直接アクセスしても`index.html`が返り、クライアント側で`src/router.ts`がページを切り替えます。
