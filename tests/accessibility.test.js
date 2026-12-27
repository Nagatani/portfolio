// 見出しの順序や読み上げられる名前、キーボードでの操作を確認する（先に npm run build が必要）
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { launch, skip, startServer, waitFor } from './helpers/browser.js';
import { pages } from './helpers/site.js';

describe('アクセシビリティ', { skip }, () => {
	let server;
	let browser;

	before(async () => {
		server = await startServer();
		browser = await launch();
		await browser.send('Page.enable');
		await browser.send('Accessibility.enable');
	});

	after(async () => {
		await browser?.close();
		await server?.close();
	});

	const open = async (url) => {
		await browser.send('Page.navigate', { url: 'about:blank' });
		await browser.send('Page.navigate', { url: server.origin + url });
		await waitFor(() => browser.evaluate(`!!document.querySelector('.footer__copyright')`), url);
	};
	const focused = (selector) => browser.evaluate(`!!document.activeElement?.matches(${JSON.stringify(selector)})`);
	const press = async (key, keyCode) => {
		for (const type of ['keyDown', 'keyUp']) {
			await browser.send('Input.dispatchKeyEvent', {
				type,
				key,
				code: key,
				windowsVirtualKeyCode: keyCode,
				...(type === 'keyDown' && key === 'Enter' && { text: '\r' })
			});
		}
	};
	/** 読み上げソフトに伝わる役割と名前 */
	const spoken = async () => {
		const { nodes } = await browser.send('Accessibility.getFullAXTree');
		return nodes
			.filter(({ ignored }) => !ignored)
			.map(({ role, name }) => ({ role: role?.value, name: name?.value?.trim() ?? '' }));
	};

	for (const url of [...pages.map((page) => page.url), '/no-such-page']) {
		test(`${url} の構造`, async () => {
			await open(url);
			const { levels, mains, badImages, duplicateIds } = JSON.parse(
				await browser.evaluate(`JSON.stringify({
					levels: [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((e) => Number(e.tagName[1])),
					mains: document.querySelectorAll('main').length,
					badImages: [...document.querySelectorAll('img')].filter((e) => !e.hasAttribute('alt')).length,
					duplicateIds: [...document.querySelectorAll('[id]')].map((e) => e.id).filter((id, i, all) => all.indexOf(id) !== i)
				})`)
			);
			assert.equal(mains, 1);
			assert.equal(badImages, 0);
			assert.deepEqual(duplicateIds, []);
			// h1 は先頭に1つだけ。見出しの段階を飛ばさない
			assert.equal(levels[0], 1);
			assert.equal(levels.filter((level) => level === 1).length, 1);
			levels.forEach((level, i) => assert.ok(i === 0 || level <= levels[i - 1] + 1, `見出しの順序: ${levels}`));

			const nodes = await spoken();
			assert.ok(nodes.some(({ role }) => role === 'heading'));
			for (const { role, name } of nodes) {
				if (['link', 'button', 'heading', 'image', 'navigation'].includes(role)) assert.ok(name, `名前のない ${role}`);
				// コマンドに見立てた飾りは読み上げない
				if (['link', 'heading'].includes(role)) assert.doesNotMatch(name, /^[$#] |\.md'|^x-title|→/);
			}
		});
	}

	test('最初の Tab で「本文へ移動」を選べて、押すと見出しに移る', async () => {
		await open('/projects');
		await press('Tab', 9);
		assert.ok(await focused('.skip-link'));
		await press('Enter', 13);
		assert.ok(await focused('h1'));
		assert.equal(await browser.evaluate('location.hash'), '');
	});

	test('メニューは、開くとそのまま Tab で進めて、Esc で閉じるとボタンに戻る', async () => {
		await open('/projects');
		assert.equal(await browser.evaluate(`document.querySelector('.navbar [aria-current="page"]')?.getAttribute('href')`), '/projects');
		await browser.evaluate(`document.querySelector('.menu-trigger').focus()`);
		await press('Enter', 13);
		await waitFor(() => browser.evaluate(`document.querySelector('.menu-trigger').ariaExpanded === 'true'`), 'メニューを開く');
		await press('Tab', 9);
		assert.ok(await focused('#global-menu li:first-child a'));
		await press('Escape', 27);
		await waitFor(() => focused('.menu-trigger[aria-expanded="false"]'), 'ボタンに戻る');
	});

	test('ページを移動すると、見出しに移る（最初の表示では移らない）', async () => {
		await open('/');
		assert.ok(await focused('body'));
		await browser.evaluate(`document.querySelector('a[href="/books"]').click()`);
		await waitFor(() => browser.evaluate(`document.querySelector('h1').textContent === 'Books'`), 'Books');
		await waitFor(() => focused('h1'), '見出し');
	});
});
