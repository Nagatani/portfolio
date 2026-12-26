// vendor/cheerio-shim が、Routify の期待どおりに routify:meta コメントを返すことを確認する
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { load } from 'cheerio';
import { htmlComments } from '@roxi/routify/lib/buildtime/plugins/metaFromFile/metaFromFile.js';

/** Routify 本体の処理を通して、コメントから meta を読み取る */
const readMeta = async (t, content) => {
	const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cheerio-shim-'));
	t.after(() => fs.rm(dir, { recursive: true }));
	const file = path.join(dir, 'page.svelte');
	await fs.writeFile(file, content);
	return htmlComments(file);
};

test('値つき・フラグ・入れ子の meta を読み取る', async (t) => {
	const meta = await readMeta(
		t,
		`<!-- routify:meta order=1 -->
		<!-- routify:meta reset -->
		<div>{#if ok}<p><!-- routify:meta data={"list":[1,"猫"]} --></p>{/if}</div>`
	);
	assert.deepEqual(meta, { order: 1, reset: true, data: { list: [1, '猫'] } });
});

test('meta ではないコメントと、コメントのないファイルは無視する', async (t) => {
	assert.deepEqual(await readMeta(t, '<!-- ただのコメント -->\n<p>本文</p>'), {});
	assert.deepEqual(await readMeta(t, ''), {});
});

test('script と style の中にあるコメント風の文字列は無視する', async (t) => {
	const meta = await readMeta(
		t,
		`<script lang="ts">const a = "<!-- routify:meta bad=1 -->";</script>
		<style>/* <!-- routify:meta bad=2 --> */</style>
		<!-- routify:meta good=3 -->`
	);
	assert.deepEqual(meta, { good: 3 });
});

test('未対応のセレクターは、黙って空を返さずエラーにする', () => {
	assert.throws(() => load('<p></p>')('p'), /未対応のセレクター/);
});
