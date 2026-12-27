// ページ間の移動（src/router.ts）が、ブラウザで期待どおりに動くことを確認する（先に npm run build が必要）
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { launch, skip, startServer, waitFor } from './helpers/browser.js';

describe('ページの移動', { skip }, () => {
	let server;
	let browser;

	before(async () => {
		server = await startServer();
		browser = await launch();
		await browser.send('Page.enable');
		await browser.send('Network.enable');
	});

	after(async () => {
		await browser?.close();
		await server?.close();
	});

	const heading = (text) =>
		waitFor(() => browser.evaluate(`document.querySelector('h1')?.textContent.includes(${JSON.stringify(text)})`), text);
	const home = () =>
		waitFor(() => browser.evaluate(`location.pathname === '/' && !!document.querySelector('.activity-list')`), 'トップページ');
	const click = (href, init = '{}') =>
		browser.evaluate(
			`document.querySelector('a[href="${href}"]').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...${init} }))`
		);
	/** 全体が再読み込みされると消える目印 */
	const mark = () => browser.evaluate('window.__mark = true');
	const marked = () => browser.evaluate('window.__mark === true');
	const scrollY = () => browser.evaluate('Math.round(scrollY)');

	beforeEach(async () => {
		// 前のテストと同じ URL でも、必ず読み込み直す
		await browser.send('Page.navigate', { url: 'about:blank' });
		await browser.send('Page.navigate', { url: `${server.origin}/` });
		await home();
		await mark();
	});

	test('リンクを押すと、再読み込みせずにページが変わり、先頭から表示する', async () => {
		await browser.evaluate('scrollTo(0, 1500)');
		await click('/projects');
		await heading('Projects');
		assert.equal(await browser.evaluate('location.pathname'), '/projects');
		assert.match(await browser.evaluate('document.title'), /^Projects - /);
		assert.equal(await browser.evaluate(`document.querySelectorAll('.navbar').length`), 1);
		assert.equal(await browser.evaluate(`document.querySelector('.navbar a.active')?.getAttribute('href')`), '/projects');
		assert.equal(await scrollY(), 0);
		assert.ok(await marked());
	});

	test('戻る・進むで、前のページと元のスクロール位置に戻る', async () => {
		await browser.evaluate('scrollTo(0, 1500)');
		await click('/projects');
		await heading('Projects');
		await browser.evaluate('scrollTo(0, 300)');
		await browser.evaluate('history.back()');
		await home();
		await waitFor(async () => (await scrollY()) === 1500, 'トップページのスクロール位置');
		await browser.evaluate('history.forward()');
		await heading('Projects');
		await waitFor(async () => (await scrollY()) === 300, '進んだ先のスクロール位置');
		assert.ok(await marked());
	});

	test('再読み込みしても、スクロール位置を保つ', async () => {
		await browser.evaluate('scrollTo(0, 1200)');
		await browser.send('Page.reload');
		await waitFor(async () => !(await marked()), '再読み込み');
		await home();
		await waitFor(async () => (await scrollY()) === 1200, '再読み込み後のスクロール位置');
	});

	test('続けて移動したときは、最後に選んだページを表示する', async () => {
		await browser.evaluate(
			`for (const href of ['/projects', '/books', '/writing']) document.querySelector('a[href="' + href + '"]').click()`
		);
		await heading('Writing');
		await new Promise((resolve) => setTimeout(resolve, 300));
		await heading('Writing');
		assert.equal(await browser.evaluate('location.pathname'), '/writing');
	});

	test('修飾キー付きのクリックと、外部・ファイルへのリンクはブラウザに任せる', async () => {
		// ルーターの後で既定の動作を止め、ルーターが止めたかどうかだけを記録する
		await browser.evaluate(`
			document.body.insertAdjacentHTML('beforeend', '<a href="/llms.txt">file</a><a href="https://example.com/">external</a>');
			window.addEventListener('click', (event) => { window.__handled = event.defaultPrevented; event.preventDefault(); });
		`);
		for (const [href, init, handled] of [
			['/projects', '{ metaKey: true }', false],
			['/projects', '{ ctrlKey: true }', false],
			['/projects', '{ shiftKey: true }', false],
			['/llms.txt', '{}', false],
			['https://example.com/', '{}', false],
			['/projects', '{}', true]
		]) {
			await click(href, init);
			assert.equal(await browser.evaluate('window.__handled'), handled, `${href} ${init}`);
		}
	});

	test('ページのファイルを読み込めないときは、サイトごと読み込み直す', async () => {
		await browser.send('Network.setBlockedURLs', { urls: ['*/assets/books-*'] });
		try {
			await click('/books');
			await waitFor(async () => !(await marked()), '読み込み直し');
		} finally {
			await browser.send('Network.setBlockedURLs', { urls: [] });
		}
		assert.equal(await browser.evaluate('location.pathname'), '/books');
	});

	test('フッターの紙は、スクロールの途中でも画面の幅いっぱいにある', async () => {
		for (let step = 1; step <= 10; step++) {
			await browser.evaluate(`(() => {
				const footer = document.querySelector('.footer');
				scrollTo(0, footer.offsetTop - innerHeight + (footer.offsetHeight * ${step}) / 10);
			})()`);
			// スクロールに連動する動きは、次の描画で反映される
			await new Promise((resolve) => setTimeout(resolve, 50));
			const gaps = await browser.evaluate(`JSON.stringify([...document.querySelectorAll('.footer .paper')]
				.map((paper) => paper.getBoundingClientRect())
				.filter(({ left, right }) => left > 0.5 || right < document.documentElement.clientWidth - 0.5))`);
			assert.equal(gaps, '[]', `フッターが ${step * 10}% 見えたとき`);
		}
	});

	test('フッターのねこは、最後までスクロールするまで隠れている', async () => {
		const offset = () => browser.evaluate(`getComputedStyle(document.querySelector('.footer .cat--sabi')).translate`);
		await browser.evaluate('scrollTo(0, 0)');
		await waitFor(async () => (await offset()) === '0px 105%', '隠れている');
		await browser.evaluate('scrollTo(0, document.documentElement.scrollHeight)');
		await waitFor(async () => ['none', '0px', '0px 0%'].includes(await offset()), '顔を出す');
	});
});
