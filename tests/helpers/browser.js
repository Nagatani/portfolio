// ビルド結果を配信し、Chrome で開くための処理（テスト用の依存パッケージは使わない）
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { preview } from 'vite';
import { REPO } from './site.js';

export const chrome = [
	process.env.CHROME_PATH,
	'/usr/bin/google-chrome',
	'/usr/bin/chromium',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find((file) => file && fs.existsSync(file));

// CI では、Chrome が見つからないまま成功扱いにしない
export const skip = !chrome && !process.env.CI && 'Chrome が見つかりません（CHROME_PATH で指定できます）';

export const CHROME_FLAGS = [
	'--headless',
	'--disable-gpu',
	'--no-first-run',
	// Google Fonts など外部の状態に結果が左右されないよう、外部への通信を止める
	'--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'
];

export const makeProfileDir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-chrome-'));
export const removeDir = (dir) => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

/** dist/client を配信する */
export const startServer = async () => {
	assert.ok(chrome, 'Chrome が見つかりません');
	assert.ok(
		fs.existsSync(path.join(REPO, 'dist/client/index.html')),
		'dist がありません。先に npm run build を実行してください'
	);
	const server = await preview({
		root: REPO,
		logLevel: 'error',
		preview: { host: '127.0.0.1', port: 0, open: false }
	});
	return { origin: `http://127.0.0.1:${server.httpServer.address().port}`, close: () => server.close() };
};

/** 条件を満たすまで待つ */
export const waitFor = async (check, label, timeout = 10_000) => {
	const deadline = Date.now() + timeout;
	for (;;) {
		const result = await check();
		if (result) return result;
		if (Date.now() > deadline) throw new Error(`時間内に終わりませんでした: ${label}`);
		await sleep(50);
	}
};

/** 操作できる Chrome を起動する（Chrome DevTools Protocol を直接使う） */
export const launch = async () => {
	const profile = makeProfileDir();
	const child = spawn(chrome, [...CHROME_FLAGS, '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], {
		stdio: 'ignore'
	});
	const exited = new Promise((resolve) => child.once('exit', resolve));
	let socket;
	const close = async () => {
		socket?.close();
		child.kill();
		await exited;
		removeDir(profile);
	};
	try {
		const portFile = path.join(profile, 'DevToolsActivePort');
		const port = await waitFor(
			() => fs.existsSync(portFile) && fs.readFileSync(portFile, 'utf8').split('\n')[0],
			'Chrome の起動',
			20_000
		);
		const target = await waitFor(
			async () => (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(({ type }) => type === 'page'),
			'タブの準備'
		);
		socket = new WebSocket(target.webSocketDebuggerUrl);
		await new Promise((resolve, reject) => {
			socket.onopen = resolve;
			socket.onerror = reject;
		});
	} catch (error) {
		await close();
		throw error;
	}

	let id = 0;
	const pending = new Map();
	socket.onmessage = ({ data }) => {
		const message = JSON.parse(data);
		pending.get(message.id)?.(message);
		pending.delete(message.id);
	};
	const send = async (method, params = {}) => {
		const message = await new Promise((resolve) => {
			pending.set(++id, resolve);
			socket.send(JSON.stringify({ id, method, params }));
		});
		if (message.error) throw new Error(`${method}: ${message.error.message}`);
		return message.result;
	};
	/** ページの中で式を評価する。ページの読み込み中は undefined になることがある */
	const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;
	return { send, evaluate, close };
};
