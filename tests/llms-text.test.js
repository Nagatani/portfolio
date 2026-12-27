// LLM 向けの概要が 2 か所に同じ内容で出力され、載せないと決めた情報を含まないことを確認する
// （先に npm run build が必要）
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { buildContent, toHtml, toMarkdown } from '../scripts/llms-text.mjs';
import { REPO, pages, read } from './helpers/site.js';

const text = read(path.join(REPO, 'dist/client/llms.txt'));
const html = read(path.join(REPO, 'dist/client/index.html'));
const body = html.slice(html.indexOf('<body'));

test('llms.txt と、JavaScript なしの HTML に同じ内容がある', () => {
	const plain = body.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&quot;', '"');
	const lines = text.split('\n').filter(Boolean);
	assert.ok(lines.length > 20);
	for (const line of lines) {
		const content = line.replace(/^(#+|>|-) /, '').replace(/^\[(.*)\]\(.*\)$/, '$1');
		assert.ok(plain.includes(content), `HTML にありません: ${content}`);
	}
});

test('連絡先・料金・依頼の項目を含まない', () => {
	for (const output of [text, body]) {
		assert.doesNotMatch(output, /@nagatani\.me|mailto:|料金|予算|見積|報酬|x\.com/i);
	}
});

test('リンク先はすべて、このサイトにあるページ', () => {
	const urls = new Set(pages.map(({ url }) => `https://nagatani.me${url}`));
	const links = [...text.matchAll(/\]\((.*?)\)/g)].map(([, url]) => url);
	assert.ok(links.length > 0);
	assert.deepEqual(links.filter((url) => !urls.has(url)), []);
});

test('HTML に使う文字はエスケープする', () => {
	const content = buildContent({
		llms: { title: 'A & B', summary: '<script>', notice: [], sections: [{ heading: '作品', paragraphs: [], list: 'projects', items: [] }] },
		books: [],
		portal: { projects: [{ name: 'x', description: '<img src="a">' }] },
		sources: { feeds: [] }
	});
	assert.match(toHtml(content), /<h1>A &amp; B<\/h1>\n<p>&lt;script&gt;<\/p>/);
	assert.match(toHtml(content), /<li>x: &lt;img src=&quot;a&quot;&gt;<\/li>/);
	assert.match(toMarkdown(content), /^# A & B\n/);
});
