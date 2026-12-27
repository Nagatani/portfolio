// ブログの新着と作品の情報を集めて src/data/portal.json に書き出すスクリプト
//
// 使い方:
//   npm run fetch               取得に失敗した分は、portal.json にある前回の内容を残す
//   npm run fetch -- --strict   1 件でも取得に失敗したら、何も書き出さずに異常終了する
//
// 集める対象は src/data/portal-sources.json で指定します。
import fs from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const DATA_DIR = path.resolve(import.meta.dirname, '../src/data');
const SOURCES = path.join(DATA_DIR, 'portal-sources.json');
const OUTPUT = path.join(DATA_DIR, 'portal.json');

const NAMED_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

const decodeEntities = (text) =>
	text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, decimal, name) => {
		if (hex) return String.fromCodePoint(parseInt(hex, 16));
		if (decimal) return String.fromCodePoint(Number(decimal));
		return NAMED_ENTITIES[name] ?? all;
	});

const textOf = (xml, tag) => {
	const raw = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))?.[1] ?? '';
	const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/)?.[1];
	return (cdata ?? decodeEntities(raw)).replace(/\s+/g, ' ').trim();
};

const attribute = (tag, name) =>
	decodeEntities(tag.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`))?.[2] ?? '');

const atomLink = (entry) => {
	const links = entry.match(/<link\s[^>]*>/g) ?? [];
	const link = links.find((tag) => ['', 'alternate'].includes(attribute(tag, 'rel')));
	return link ? attribute(link, 'href') : '';
};

/** 日本時間での日付（YYYY-MM-DD） */
const toDate = (value) =>
	new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date(value));

const isHttps = (url) => URL.canParse(url) && new URL(url).protocol === 'https:';

/** RSS 2.0 / Atom から記事の一覧を取り出す（自分のブログのフィードを対象にした最小限の処理） */
export const parseFeed = (xml, source) => {
	const blocks = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) ?? [];
	const posts = blocks.map((block) => {
		const isAtom = block.startsWith('<entry');
		// 本文に含まれるタグを、記事の情報と取り違えないようにする
		const entry = block.replace(/<content[\s>][\s\S]*?<\/content>/g, '');
		const url = isAtom ? atomLink(entry) : textOf(entry, 'link');
		const title = textOf(entry, 'title');
		const published = isAtom
			? textOf(entry, 'published') || textOf(entry, 'updated')
			: textOf(entry, 'pubDate');
		if (!title || !isHttps(url) || Number.isNaN(Date.parse(published))) {
			throw new Error(`記事の情報を読み取れません: ${title || url || '(不明)'}`);
		}
		return {
			title,
			url,
			date: toDate(published),
			summary: textOf(entry, isAtom ? 'summary' : 'description'),
			source
		};
	});
	if (posts.length === 0) throw new Error('記事が 1 件も見つかりません');
	return posts;
};

const round = (value) => Math.round(value * 10) / 10;

/**
 * 言語ごとのバイト数を、割合（%）の多い順に変換する。
 * 5 番目以降と 1% 未満の言語は「その他」にまとめる
 */
export const toLanguages = (bytes) => {
	const total = Object.values(bytes).reduce((sum, size) => sum + size, 0);
	if (total === 0) return [];
	const languages = Object.entries(bytes)
		.map(([name, size]) => ({ name, percent: round((size / total) * 100) }))
		.sort((a, b) => b.percent - a.percent)
		.filter(({ percent }, index) => index < 4 && percent >= 1);
	const rest = round(100 - languages.reduce((sum, { percent }) => sum + percent, 0));
	return rest > 0 ? [...languages, { name: 'その他', percent: rest }] : languages;
};

/** GitHub API の応答を作品の情報に変換する。公開されていないものは null */
export const toProject = (repository, { url, description, languages = {} } = {}) => {
	if (!repository || repository.private) return null;
	return {
		name: repository.name,
		url: url ?? (isHttps(repository.homepage) ? repository.homepage : repository.html_url),
		repo: repository.html_url,
		languages: toLanguages(languages),
		description: description ?? repository.description ?? ''
	};
};

/**
 * portal-sources.json に直接書いた作品（リポジトリが非公開のサービスなど）を、作品の情報に変換する。
 * languages は、GitHub の Languages API と同じ { 言語名: 量 } の形
 */
export const toService = ({ name, url, description, languages = {} }) => {
	if (!name || !isHttps(url) || !description) {
		throw new Error('repo のない作品には、name、url（https）、description が必要です');
	}
	return { name, url, repo: null, languages: toLanguages(languages), description };
};

/** GitHub API のリポジトリ一覧から、最近更新したものを新しい順に取り出す */
export const toActivity = (repositories, { limit, exclude }) =>
	repositories
		.filter(({ name, fork, archived, private: hidden }) => !fork && !archived && !hidden && !exclude.includes(name))
		.sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
		.slice(0, limit)
		.map(({ name, html_url, description, pushed_at }) => ({
			name,
			url: html_url,
			description: description ?? '',
			date: toDate(pushed_at)
		}));

const request = async (url, headers = {}, attempts = 3) => {
	for (let attempt = 1; ; attempt++) {
		try {
			const response = await fetch(url, { headers, signal: AbortSignal.timeout(10_000) });
			if (response.ok || response.status === 404) return response;
			throw new Error(`HTTP ${response.status}`);
		} catch (error) {
			if (attempt >= attempts) throw error;
			await sleep(1000 * attempt);
		}
	}
};

const fetchFeed = async ({ name, url }) => {
	const response = await request(url);
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return parseFeed(await response.text(), name);
};

const requestGitHub = (pathname) => {
	const token = process.env.GITHUB_TOKEN;
	return request(`https://api.github.com${pathname}`, {
		Accept: 'application/vnd.github+json',
		...(token && { Authorization: `Bearer ${token}` })
	});
};

const fetchProject = async ({ repo, url, description }) => {
	const response = await requestGitHub(`/repos/${repo}`);
	// 削除または非公開にしたものは、前回の内容を残さず一覧から外す
	if (!response.ok) return null;
	const languages = await requestGitHub(`/repos/${repo}/languages`);
	if (!languages.ok) throw new Error(`HTTP ${languages.status}`);
	return toProject(await response.json(), { url, description, languages: await languages.json() });
};

const fetchActivity = async (options) => {
	const response = await requestGitHub(`/users/${options.user}/repos?type=owner&sort=pushed&per_page=100`);
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return toActivity(await response.json(), options);
};

/** 取得結果をまとめる。失敗した分は previous から補う */
export const collect = async (sources, previous, { loadFeed, loadProject, loadActivity }) => {
	const failures = [];
	const attempt = async (label, load, fallback) => {
		try {
			return await load();
		} catch (error) {
			failures.push(`${label}: ${error.message}`);
			return fallback();
		}
	};
	const [posts, projects, activity] = await Promise.all([
		Promise.all(
			sources.feeds.map((feed) =>
				attempt(
					feed.name,
					() => loadFeed(feed),
					() => previous.posts.filter(({ source }) => source === feed.name)
				)
			)
		),
		Promise.all(
			sources.projects.map((project) =>
				attempt(
					project.repo ?? project.name,
					() => (project.repo ? loadProject(project) : toService(project)),
					() => project.repo && previous.projects.find(({ repo }) => repo === `https://github.com/${project.repo}`)
				)
			)
		),
		attempt('最近の活動', () => loadActivity(sources.activity), () => previous.activity)
	]);
	return {
		data: {
			posts: posts.flat().sort((a, b) => b.date.localeCompare(a.date)),
			projects: projects.filter(Boolean),
			activity
		},
		failures
	};
};

const readJson = async (file) => JSON.parse(await fs.readFile(file, 'utf8'));

if (import.meta.main) {
	const strict = process.argv.includes('--strict');
	const previous = await readJson(OUTPUT).catch(() => ({ posts: [], projects: [], activity: [] }));
	const { data, failures } = await collect(await readJson(SOURCES), previous, {
		loadFeed: fetchFeed,
		loadProject: fetchProject,
		loadActivity: fetchActivity
	});
	for (const failure of failures) {
		console.warn(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}取得に失敗しました: ${failure}`);
	}
	if (strict && failures.length > 0) {
		process.exitCode = 1;
	} else {
		await fs.writeFile(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
		console.log(`記事 ${data.posts.length} 件、作品 ${data.projects.length} 件、最近の活動 ${data.activity.length} 件を書き出しました`);
	}
}
