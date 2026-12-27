// 書籍の表示が、発売日の前後で切り替わることを確認する
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { releaseLabel, today } from '../src/release.ts';

test('書籍は、発売日の前日まで「発売予定」、未定なら「執筆中」と表示する', () => {
	assert.equal(releaseLabel('2027-01-04', '2027-01-03'), '発売予定');
	assert.equal(releaseLabel('2027-01-04', '2027-01-04'), '発売');
	assert.equal(releaseLabel(''), '執筆中');
	// 日本時間で日付が変わった直後
	assert.equal(today(new Date('2027-01-03T15:00:00Z')), '2027-01-04');
});
