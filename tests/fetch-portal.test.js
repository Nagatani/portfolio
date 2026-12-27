// ブログのフィードと GitHub の情報を、正しく変換・統合できることを確認する（通信はしない）
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collect, parseFeed, toActivity, toLanguages, toProject, toService } from '../scripts/fetch-portal.mjs';

test('RSS を読み取り、日付を日本時間にする', () => {
	const xml = `<rss><channel><title>Blog</title><link>https://example.com/</link>
		<item><title>A &amp; B&#x732B;</title><link>https://example.com/a/</link>
		<description><![CDATA[1 < 2]]></description><pubDate>Wed, 31 Dec 2025 15:30:00 GMT</pubDate></item>
		</channel></rss>`;
	assert.deepEqual(parseFeed(xml, 'Blog'), [
		{ title: 'A & B猫', url: 'https://example.com/a/', date: '2026-01-01', summary: '1 < 2', source: 'Blog' }
	]);
});

test('Atom を読み取り、本文の中のタグは無視する', () => {
	const xml = `<feed><title>Blog</title><link href="https://example.com/" rel="alternate"/>
		<entry><content type="html"><title>本文</title><link href="https://example.com/bad"/></content>
		<title>記事</title><link rel="edit" href="https://example.com/edit"/><link href="https://example.com/a"/>
		<published>2026-12-19T00:00:00Z</published><updated>2026-12-20T00:00:00Z</updated></entry></feed>`;
	assert.deepEqual(parseFeed(xml, 'Blog'), [
		{ title: '記事', url: 'https://example.com/a', date: '2026-12-19', summary: '', source: 'Blog' }
	]);
});

test('記事がないフィードや、https 以外のリンクはエラーにする', () => {
	assert.throws(() => parseFeed('<html></html>', 'Blog'), /見つかりません/);
	const xml = `<item><title>x</title><link>javascript:alert(1)</link><pubDate>Wed, 31 Dec 2025 00:00:00 GMT</pubDate></item>`;
	assert.throws(() => parseFeed(xml, 'Blog'), /読み取れません/);
});

test('作品は公開 URL を優先し、なければ GitHub にリンクする', () => {
	const repository = { name: 'app', html_url: 'https://github.com/me/app', homepage: '', description: '説明' };
	assert.deepEqual(toProject(repository), {
		name: 'app', url: 'https://github.com/me/app', repo: 'https://github.com/me/app', languages: [], description: '説明'
	});
	const customized = toProject({ ...repository, homepage: 'https://app.example.com/' }, { description: '上書き' });
	assert.equal(customized.url, 'https://app.example.com/');
	assert.equal(customized.description, '上書き');
	assert.equal(toProject(repository, { url: 'https://example.com/demo/' }).url, 'https://example.com/demo/');
	assert.equal(toProject({ ...repository, private: true }), null);
});

test('リポジトリが非公開の作品は、直接書いた情報だけで載せる', async () => {
	const service = { name: 'app', url: 'https://app.example.com/', description: '説明' };
	const expected = { ...service, repo: null, languages: [] };
	assert.deepEqual(toService(service), expected);
	assert.deepEqual(toService({ ...service, languages: { Rust: 3, CSS: 1 } }).languages, [
		{ name: 'Rust', percent: 75 },
		{ name: 'CSS', percent: 25 }
	]);
	assert.throws(() => toService({ ...service, url: 'http://app.example.com/' }), /https/);
	assert.throws(() => toService({ ...service, description: '' }), /description/);

	// GitHub には問い合わせず、書いた順に並べる
	const { data, failures } = await collect(
		{ feeds: [], projects: [service, { repo: 'me/a' }], activity: {} },
		{ posts: [], projects: [], activity: [] },
		{ loadProject: async ({ repo }) => ({ repo }), loadActivity: async () => [] }
	);
	assert.deepEqual(data.projects, [expected, { repo: 'me/a' }]);
	assert.deepEqual(failures, []);
});

test('言語の割合を多い順にし、5 番目以降と 1% 未満を「その他」にまとめる', () => {
	assert.deepEqual(toLanguages({ CSS: 100, TypeScript: 500, HTML: 95, Rust: 300, Shell: 5 }), [
		{ name: 'TypeScript', percent: 50 },
		{ name: 'Rust', percent: 30 },
		{ name: 'CSS', percent: 10 },
		{ name: 'HTML', percent: 9.5 },
		{ name: 'その他', percent: 0.5 }
	]);
	assert.deepEqual(toLanguages({ Rust: 995, HTML: 5 }), [
		{ name: 'Rust', percent: 99.5 },
		{ name: 'その他', percent: 0.5 }
	]);
	assert.deepEqual(toLanguages({ Rust: 10 }), [{ name: 'Rust', percent: 100 }]);
	assert.deepEqual(toLanguages({}), []);
});

test('最近の活動は、対象外のものを除いて更新の新しい順に並べる', () => {
	const repository = (name, day, rest = {}) => ({
		name, html_url: `https://github.com/me/${name}`, pushed_at: `2026-12-${day}T00:00:00Z`, ...rest
	});
	const activity = toActivity(
		[
			repository('older', '10'),
			repository('newest', '20', { description: '説明' }),
			repository('excluded', '21'),
			repository('fork', '22', { fork: true }),
			repository('archived', '23', { archived: true }),
			repository('private', '24', { private: true }),
			repository('oldest', '01')
		],
		{ limit: 2, exclude: ['excluded'] }
	);
	assert.deepEqual(activity, [
		{ name: 'newest', url: 'https://github.com/me/newest', description: '説明', date: '2026-12-20' },
		{ name: 'older', url: 'https://github.com/me/older', description: '', date: '2026-12-10' }
	]);
});

test('取得に失敗した分だけ前回の内容を残し、新しい順に並べる', async () => {
	const sources = { feeds: [{ name: 'old' }, { name: 'new' }], projects: [{ repo: 'me/a' }, { repo: 'me/gone' }] };
	const previous = {
		posts: [{ source: 'old', date: '2026-01-01' }, { source: 'new', date: '2020-01-01' }],
		projects: [{ repo: 'https://github.com/me/a' }, { repo: 'https://github.com/me/gone' }],
		activity: [{ name: 'a' }]
	};
	const { data, failures } = await collect(sources, previous, {
		loadFeed: async ({ name }) => {
			if (name === 'old') throw new Error('停止中');
			return [{ source: 'new', date: '2026-02-01' }];
		},
		loadProject: async ({ repo }) => {
			if (repo === 'me/gone') return null;
			throw new Error('停止中');
		},
		loadActivity: async () => {
			throw new Error('停止中');
		}
	});
	assert.deepEqual(data, {
		posts: [{ source: 'new', date: '2026-02-01' }, { source: 'old', date: '2026-01-01' }],
		projects: [{ repo: 'https://github.com/me/a' }],
		activity: [{ name: 'a' }]
	});
	assert.deepEqual(failures, ['old: 停止中', 'me/a: 停止中', '最近の活動: 停止中']);
});
