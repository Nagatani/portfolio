// 年表の並び順、書籍の発売前後の表示、年ごとのまとめ方を確認する
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildTimeline, groupByYear, releaseLabel, today } from '../src/timeline.ts';

const portal = {
	posts: [{ title: '記事', url: 'https://example.com/post', date: '2026-05-01', source: 'Blog' }],
	projects: [{ name: 'app', url: 'https://example.com/app', created: '2026-06-01' }]
};
const books = [
	{ title: '本', released: '2027-01-04', links: [{ url: 'https://example.com/book' }] },
	{ title: '執筆中の本', released: '', links: [{ url: 'https://example.com/draft' }] }
];

test('新しい順に並べ、執筆中の本は載せない', () => {
	const events = buildTimeline(portal, books, '2026-12-27');
	assert.deepEqual(events.map(({ kind, title }) => [kind, title]), [['book', '本'], ['project', 'app'], ['writing', '記事']]);
	assert.deepEqual(groupByYear(events).map(({ year, items }) => [year, items.length]), [['2027', 1], ['2026', 2]]);
});

test('書籍は、発売日の前日まで「発売予定」と表示する', () => {
	const label = (current) => buildTimeline(portal, books, current)[0].label;
	assert.equal(label('2027-01-03'), '発売予定');
	assert.equal(label('2027-01-04'), '発売');
	assert.equal(releaseLabel(''), '執筆中');
	// 日本時間で日付が変わった直後
	assert.equal(today(new Date('2027-01-03T15:00:00Z')), '2027-01-04');
});
