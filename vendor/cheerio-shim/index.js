/**
 * @roxi/routify 専用の cheerio 最小代替。
 *
 * cheerio 1.2.0 は脆弱性のある domutils 3 系などに依存しており、修正版（domutils 4 系）とは互換性がない。
 * Routify が cheerio を使うのは、ビルド時に `<!-- routify:meta ... -->` を集める処理
 * （lib/buildtime/plugins/metaFromFile/metaFromFile.js）だけなので、その呼び出しに必要な分だけを実装する。
 *
 *   $('*').contents().filter((i, el) => el.type === 'comment').each((i, el) => el.data)
 *
 * cheerio が修正版の依存に対応したら、このディレクトリと package.json の
 * devDependencies.cheerio / overrides.cheerio を削除する。
 */

// script / style の中身はコメントとして扱わないよう、先にまとめて読み飛ばす
const PATTERN = /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<!--([\s\S]*?)-->/gi;

export const load = (html) => {
	const comments = [...html.matchAll(PATTERN)]
		.filter((match) => match[2] !== undefined)
		.map((match) => ({ type: 'comment', data: match[2] }));

	return (selector) => {
		if (selector !== '*') throw new Error(`cheerio-shim: 未対応のセレクターです: ${selector}`);
		return {
			contents: () => ({
				filter: (predicate) => {
					const nodes = comments.filter((node, i) => predicate(i, node));
					return { each: (callback) => nodes.forEach((node, i) => callback(i, node)) };
				}
			})
		};
	};
};
