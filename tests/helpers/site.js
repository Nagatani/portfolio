// テストで共有する、ページ一覧とファイル探索の処理
import fs from 'node:fs';
import path from 'node:path';

export const REPO = path.resolve(import.meta.dirname, '../..');
export const PAGES_DIR = path.join(REPO, 'src/pages');

export const read = (file) => fs.readFileSync(file, 'utf8');

/** dir 以下の、指定した拡張子のファイルを絶対パスで返す */
export const listFiles = (dir, extensions) =>
	fs
		.readdirSync(dir, { recursive: true })
		.filter((file) => extensions.includes(path.extname(file)))
		.map((file) => path.join(dir, file))
		.sort();

/** 記事の先頭にある `key: value` 形式の設定を読む（このサイトで使う 1 行の値だけに対応） */
export const frontMatter = (file) => {
	const block = read(file).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
	return Object.fromEntries(
		[...block.matchAll(/^(\w+):[ \t]*(.*?)[ \t]*$/gm)].map(([, key, value]) => [
			key,
			value.replace(/^(["'])(.*)\1$/, '$2')
		])
	);
};

/** URL を持つページの一覧。`_` で始まる部品と、`[...404]` は除く */
export const pages = listFiles(PAGES_DIR, ['.svelte', '.md'])
	.map((file) => ({ file, name: path.relative(PAGES_DIR, file).replaceAll(path.sep, '/') }))
	.filter(({ name }) => !name.split('/').some((part) => /^[_[]/.test(part)))
	.map(({ file, name }) => ({
		file,
		name,
		url: `/${name.replace(/\.(svelte|md)$/, '')}`.replace(/\/index$/, '') || '/'
	}));

export const articles = pages.filter(({ name }) => name.endsWith('.md'));
