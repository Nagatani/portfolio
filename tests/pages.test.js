// ビルド結果をブラウザで開き、各ページが描画されることを確認する（先に npm run build が必要）
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { promisify } from 'node:util';
import { preview } from 'vite';
import { REPO, articles, frontMatter, read } from './helpers/site.js';

const SITE_TITLE = read(path.join(REPO, 'src/site.ts')).match(/SITE_TITLE = "(.+)"/)[1];

const portal = JSON.parse(read(path.join(REPO, 'src/data/portal.json')));
const sources = JSON.parse(read(path.join(REPO, 'src/data/portal-sources.json')));
const books = JSON.parse(read(path.join(REPO, 'src/data/books.json')));

const chrome = [
	process.env.CHROME_PATH,
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find((file) => file && fs.existsSync(file));

// CI では、Chrome が見つからないまま成功扱いにしない
const skip = !chrome && !process.env.CI && 'Chrome が見つかりません（CHROME_PATH で指定できます）';

const decode = (html) =>
	html
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"')
		.replaceAll('&nbsp;', '\u00a0')
		.replaceAll('&amp;', '&');

/** 最初に見つかった要素の文字列 */
const textOf = (html, tag) => {
	const inner = html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`))?.[1];
	return inner && decode(inner.replace(/<[^>]*>/g, '')).trim();
};

describe('ページの表示', { skip, concurrency: 3 }, () => {
	let server;
	let origin;
	let profiles;

	before(async () => {
		assert.ok(chrome, 'Chrome が見つかりません');
		assert.ok(
			fs.existsSync(path.join(REPO, 'dist/client/index.html')),
			'dist がありません。先に npm run build を実行してください'
		);
		profiles = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-chrome-'));
		server = await preview({
			root: REPO,
			logLevel: 'error',
			preview: { host: '127.0.0.1', port: 0, open: false }
		});
		origin = `http://127.0.0.1:${server.httpServer.address().port}`;
	});

	after(async () => {
		await server?.close();
		if (profiles) fs.rmSync(profiles, { recursive: true, force: true, maxRetries: 5 });
	});

	/** ページを開き、描画後の HTML を返す */
	const render = async (url) => {
		const { stdout } = await promisify(execFile)(
			chrome,
			[
				'--headless',
				'--disable-gpu',
				'--no-first-run',
				`--user-data-dir=${fs.mkdtempSync(path.join(profiles, 'p-'))}`,
				// Google Fonts など外部の状態に結果が左右されないよう、外部への通信を止める
				'--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1',
				'--virtual-time-budget=5000',
				'--dump-dom',
				origin + url
			],
			{ timeout: 30_000, killSignal: 'SIGKILL', maxBuffer: 10 * 1024 * 1024 }
		);
		return stdout;
	};

	test('/', async () => {
		const html = await render('/');
		assert.equal(textOf(html, 'title'), SITE_TITLE);
		assert.equal(textOf(html, 'main')?.includes('猫のように生きたい'), true);
		assert.match(html, /<nav class="navbar/);
		assert.match(html, /<ul class="activity-list/);
		assert.match(html, /<p class="activity-list__description/);
		assert.doesNotMatch(html, /<main id="static-content"/);
		for (const { site, description } of sources.feeds) {
			assert.ok(html.includes(`href="${site}"`), `${site} へのリンクがありません`);
			assert.ok(html.includes(description));
		}
	});

	for (const { file, url } of articles) {
		test(url, async () => {
			const { title, description } = frontMatter(file);
			const html = await render(url);
			assert.equal(textOf(html, 'title'), `${title} - ${SITE_TITLE}`);
			assert.equal(textOf(html, 'h1'), title);
			assert.equal(textOf(html, 'h2'), description);
			assert.match(html, /<nav class="navbar/);
		});
	}

	for (const [url, title, itemClass, items] of [
		['/writing', 'Writing', 'writing-list__meta', portal.posts],
		['/projects', 'Projects', 'project-list__name', portal.projects],
		['/books', 'Books', 'book-list__title', books]
	]) {
		test(url, async () => {
			const html = await render(url);
			assert.equal(textOf(html, 'title'), `${title} - ${SITE_TITLE}`);
			assert.equal(textOf(html, 'h1'), title);
			assert.ok(items.length > 0);
			assert.equal(html.match(new RegExp(`class="${itemClass}\\b`, 'g'))?.length, items.length);
		});
	}

	test('存在しない URL では 404 を表示する', async () => {
		const html = await render('/no-such-page');
		assert.equal(textOf(html, 'title'), `ページが見つかりません - ${SITE_TITLE}`);
		assert.match(textOf(html, 'h1') ?? '', /404/);
		assert.match(html, /<svg class="cat/);
	});
});
