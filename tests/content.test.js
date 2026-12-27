// ビルドや型チェックでは見つからない、リンク切れや記事の設定漏れを確認する
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { REPO, articles, frontMatter, listFiles, pages, read } from './helpers/site.js';

const SITE_ORIGIN = 'https://nagatani.me';
const urls = new Set(pages.map(({ url }) => url));

/** ファイルに書かれたサイト内の絶対パス（"/work"、(/images/a.webp) など）を集める */
const internalPaths = (file) => {
	const source = read(file)
		.replace(/<!--[\s\S]*?-->/g, '')
		.replaceAll(`${SITE_ORIGIN}/`, '/');
	// cover_image は引用符なしでも書けるため、`key: /path` の形も対象にする
	const matches = source.matchAll(/(?:["'(]|^\w+:[ \t]*)(\/(?!\/)[^\s"'()]*)/gm);
	return [...matches].map(([, value]) => value.replace(/[?#].*$/, ''));
};

// ビルド時に作られるファイル（中身は llms-text.test.js で確認する）
const generated = new Set(['/llms.txt']);

const exists = (target) => {
	if (urls.has(target) || generated.has(target)) return true;
	// 画像などは public/ から、/src/main.ts のようなエントリはリポジトリ直下から配信される
	return ['public', '.'].some((dir) =>
		fs.statSync(path.join(REPO, dir, target), { throwIfNoEntry: false })?.isFile()
	);
};

test('サイト内のリンク先と画像が存在する', () => {
	const files = [
		path.join(REPO, 'index.html'),
		path.join(REPO, 'public/manifest.json'),
		...listFiles(path.join(REPO, 'src'), ['.svelte', '.md', '.scss'])
	];
	const found = files.flatMap((file) =>
		internalPaths(file).map((target) => ({ file: path.relative(REPO, file), target }))
	);
	// 抽出の正規表現が壊れて、何も調べずに成功することを防ぐ
	assert.ok(found.some(({ target }) => target === '/work'));
	assert.ok(found.some(({ target }) => target.startsWith('/images/')));

	const broken = found.filter(({ target }) => !exists(target));
	assert.deepEqual(broken, []);
});

test('記事に title と description がある', () => {
	assert.ok(articles.length > 0);
	for (const { file, name } of articles) {
		const { title, description } = frontMatter(file);
		assert.ok(title, `${name}: title がありません`);
		assert.ok(description, `${name}: description がありません`);
	}
});
