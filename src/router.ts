// src/pages/ のファイル名をそのまま URL にする、小さなルーター
import { tick } from 'svelte';
import type { Component } from 'svelte';
import { derived, get, writable } from 'svelte/store';
import NotFound from './pages/[...404].svelte';

type Page = { path: string; component: Component };

// `_` で始まる部品と `[...404]` はページにしない
const files = import.meta.glob<{ default: Component }>(['./pages/**/*.{svelte,md}', '!./pages/**/[_[]*']);

const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

const routes = new Map(
	Object.entries(files).map(([file, load]) => [
		normalize(file.replace(/^\.\/pages/, '').replace(/\.(svelte|md)$/, '').replace(/\/index$/, '')),
		load
	])
);

const current = writable<Page | null>(null);

/** 表示中のページ（最初の読み込みが終わるまでは null） */
export const page = { subscribe: current.subscribe };

/** 表示中のページへのリンクかどうか */
export const isActive = derived(current, (now) => (path: string) => now?.path === path);

// ---- スクロール位置の記憶（履歴の 1 件ごとに key を付けて区別する） ----

const STORAGE_KEY = 'scroll-positions';
let positions: Record<string, number> = {};
let currentKey = '';

const readKey = (): string => history.state?.key ?? '';
const newState = () => ({ key: Math.random().toString(36).slice(2) });

// sessionStorage は、ブラウザの設定によっては使えない（使えなくても表示には影響しない）
const loadPositions = () => {
	try {
		positions = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}');
	} catch {}
};
const savePositions = () => {
	positions[currentKey] = scrollY;
	try {
		sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
	} catch {}
};

// ---- ページの切り替え ----

let latest = 0;

/** ページが変わったことが読み上げソフトに伝わり、Tab キーでも本文から進めるように、見出しを選ぶ */
export const focusHeading = (options?: FocusOptions) => {
	const heading = document.querySelector('h1');
	heading?.setAttribute('tabindex', '-1');
	heading?.focus(options);
};

/** 今の URL のページを読み込んで表示する。読み込みが終わるまでは前のページを残す */
const show = async (scrollTop: number) => {
	const turn = ++latest;
	const path = normalize(location.pathname);
	const load = routes.get(path);
	const component = load ? (await load()).default : NotFound;
	// 読み込み中に別のページへ移動していたら、何もしない
	if (turn !== latest) return;
	const moved = get(current) !== null;
	current.set({ path, component });
	await tick();
	scrollTo({ top: scrollTop, behavior: 'instant' });
	if (moved) focusHeading({ preventScroll: true });
};

const onClick = (event: MouseEvent) => {
	// 新しいタブで開くなどの操作は、ブラウザに任せる
	if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const link = event.target instanceof Element && event.target.closest('a');
	if (!link || link.target || link.hasAttribute('download') || link.hash) return;
	// 外部のサイトや、ページではないファイルへのリンクも同様
	if (link.origin !== location.origin || !routes.has(normalize(link.pathname))) return;

	event.preventDefault();
	positions[currentKey] = scrollY;
	if (link.href !== location.href) history.pushState(newState(), '', link.href);
	currentKey = readKey();
	// 公開中のファイルが入れ替わって読み込めないときは、サイトごと読み込み直す
	show(0).catch(() => location.reload());
};

const onPopState = () => {
	positions[currentKey] = scrollY;
	currentKey = readKey();
	show(positions[currentKey] ?? 0).catch(() => location.reload());
};

export const startRouter = () => {
	history.scrollRestoration = 'manual';
	loadPositions();
	if (!readKey()) history.replaceState(newState(), '');
	currentKey = readKey();
	addEventListener('click', onClick);
	addEventListener('popstate', onPopState);
	addEventListener('pagehide', savePositions);
	return show(positions[currentKey] ?? 0);
};
