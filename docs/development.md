# 開発環境

## 必要なもの

- Node.js（バージョンはリポジトリ直下の`.node-version`を参照）
- npm

`.node-version`はnodenvとmiseのどちらでも読み込まれ、リポジトリ内に入ると自動的にそのバージョンに切り替わります。
GitHub Actionsも同じファイルを参照します。

## セットアップ

```sh
npm ci
```

> **補足**: npm 11以降では、esbuildなど一部パッケージのinstall scriptが既定で保留され、警告が表示されます。
> ビルドや開発サーバーの動作には影響ありません。許可する場合は`npm install-scripts approve <パッケージ名>`を実行します。

## npm scripts

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | Vite開発サーバーを起動（`0.0.0.0`で待ち受け、HMRあり）。http://localhost:5173 |
| `npm run build` | 本番ビルド。`dist/client/`に出力 |
| `npm run preview` | ビルド結果をローカルで配信して確認。http://localhost:4173 |
| `npm run fetch` | ブログの新着と作品の情報を取得（[content.md](content.md#書いたものつくったもの最近の活動)を参照） |
| `npm run image` | 画像をWebPに変換・縮小（[content.md](content.md#画像)を参照） |
| `npm run check` | `svelte-check`による型チェック |
| `npm test` | テストを実行（先に`npm run build`が必要） |

## 型チェックについて

`npm run check`は、ビルド時に生成される`.routify/routes.default.js`を参照します。
`.routify/`がない状態（クローン直後など）で実行すると「モジュールが見つからない」というエラーになるため、先に`npm run build`か`npm run dev`を実行してください。

現在、`src/pages/_footer.svelte`の未使用CSSセレクタ（`.footer p span`）について警告が1件出ますが、表示には影響しません。

## テスト

Node.js標準の`node:test`を使い、テスト用の依存パッケージは追加していません。

```sh
npm run build
npm test
```

| ファイル | 確認すること |
| --- | --- |
| `tests/cheerio-shim.test.js` | `vendor/cheerio-shim`がRoutifyの期待どおりに動くこと |
| `tests/content.test.js` | サイト内のリンク先と画像があること、記事に`title`と`description`があること |
| `tests/fetch-portal.test.js` | ブログと作品の情報を正しく変換できること、取得に失敗しても前回の内容が残ること（通信はしない） |
| `tests/release.test.js` | 書籍の表示が、発売日の前後で切り替わること |
| `tests/llms-text.test.js` | LLM向けの概要が正しく出力され、連絡先や料金を含まないこと |
| `tests/pages.test.js` | ビルド結果をChromeで開き、各ページの見出しとタイトルが表示されること |

記事を追加すると、自動的にテストの対象になります。
Chromeが見つからない場合、`pages.test.js`はスキップされます（CIでは失敗になります）。標準以外の場所にある場合は、環境変数`CHROME_PATH`で指定してください。

メニューの開閉などの操作は、テストの対象外です。

## 本番と同じ状態で確認する

```sh
npm run build
npm run preview   # http://localhost:4173
```

`vite preview`も存在しないパスに`index.html`を返すため、`/about-programming`などへの直接アクセスも本番と同様に確認できます。
