# 依存パッケージ

## 主要パッケージ

| パッケージ | バージョン | 備考 |
| --- | --- | --- |
| `svelte` | 5系 | 既存コンポーネントはSvelte 4の書き方（`export let`、`$:`、`<slot>`）のまま動作しています |
| `vite` | 8系 | |
| `@sveltejs/vite-plugin-svelte` | 7系 | Vite 8に対応する系列 |
| `mdsvex` | 0.12系 | Markdownページ用 |
| `typescript` | 6系 | 最新は7系ですが、`svelte-check`が未対応 |
| `svelte-check` | 4系 | |

## バージョンを固定している理由

### TypeScriptを6系に留めている

TypeScript 7はGo製の新しいコンパイラで、従来のコンパイラAPIを提供していません。
`svelte-check`はTypeScriptのコンパイラAPIを使うため、peer依存が`^5.0.0 || ^6.0.0`になっています。

## 依存を増やさない方針

依存の依存が多いパッケージは、使っている機能が小さければ自作に置き換えます。
自作すること自体は目的ではないため、Markdownの解析（`mdsvex`）や画像変換（`sharp`）のように、自作の負担が大きいものは使い続けます。

| 外したもの | 代わり | 理由 |
| --- | --- | --- |
| `@roxi/routify` | `src/router.ts` | 使っていたのはページの一覧作成、リンク、現在地の判定だけだったため。間接的な依存を含めて28個減り、Viteの版の制約と`cheerio`の代替（`vendor/cheerio-shim`）も不要になった |
| `tslib` | なし | 使っていなかったため |
| `sass` | 標準のCSS | 使っていた機能の大半（入れ子、変数）が標準のCSSで書けるようになったため。間接的な依存を含めて9個減った |

## 2026年10月の更新で変えたこと（Routifyは、その後取り外し済み）

| 変更前 | 変更後 | 理由 |
| --- | --- | --- |
| Rollup 2 | Vite 7 | Routify 3がVite専用のため |
| Routify 2 | Routify 3 | Routify 2はNode 22以降で動かず、Svelte 5にも非対応のため |
| Svelte 4 | Svelte 5 | 最新安定版 |
| `_layout.svelte` | `_module.svelte` | Routify 3のレイアウトのファイル名 |
| `_article_layout.svelte` | `_article.svelte` | 名前に`layout`を含むとRoutify 3がルートとして扱うため |
| `public/index.html` | `index.html` | Viteはリポジトリ直下の`index.html`をエントリにするため |
| `public/global.css`（sass CLIで生成） | `src/main.ts`でSCSSをimport | Viteで直接コンパイルできるため |
| `new App(...)` | `mount(App, ...)` | Svelte 5のAPI |
| `public/build/` | `dist/client/` | Routify 3のViteプラグインの出力先 |

不要になったRollupのプラグイン、`sirv-cli`、`npm-run-all`、`svelte-preprocess`などは削除しました。

## 更新の確認方法

```sh
npx npm-check-updates
```

更新後は以下を確認してください。

```sh
npm run build
npm run check
npm test
npm run preview   # トップページと記事ページを表示して確認
```
