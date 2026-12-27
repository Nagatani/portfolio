// 作品で使っている言語の色が、登録の有無にかかわらず決まることを確認する
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OTHER, fallback, languageColors, registered } from '../src/language-colors.ts';

const project = (...names) => ({ languages: names.map((name) => ({ name })) });

test('登録済みの言語は決まった色、「その他」は灰色になる', () => {
	const colors = languageColors([project('Rust', 'その他')]);
	assert.equal(colors.get('Rust'), registered.Rust);
	assert.equal(colors.get('その他'), OTHER);
});

test('登録していない言語には、出てきた順に予備の色を割り当てる', () => {
	const colors = languageColors([project('Rust', '未登録A', 'その他'), project('未登録B', '未登録A')]);
	assert.equal(colors.get('未登録A'), fallback[0]);
	assert.equal(colors.get('未登録B'), fallback[1]);
});

test('予備の色を使い切っても、同じ作品の中では色が重ならない', () => {
	const names = fallback.map((_, index) => `未登録${index}`);
	const projects = [project(...names), project('追加1', names[0]), project('追加2', '追加1', names[1])];
	const colors = languageColors(projects);
	for (const { languages } of projects) {
		const used = languages.map(({ name }) => colors.get(name));
		assert.ok(used.every((color) => fallback.includes(color)));
		assert.equal(new Set(used).size, used.length);
	}
});

test('登録済みの色と予備の色に、重複がない', () => {
	const all = [...Object.values(registered), ...fallback, OTHER];
	assert.equal(new Set(all).size, all.length);
});
