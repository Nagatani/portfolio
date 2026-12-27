// JavaScript を実行しない環境や LLM に読ませる概要を作り、次の 2 か所に出力する Vite プラグイン
//   - /llms.txt（Markdown）
//   - index.html の <!--static-content-->（同じ内容の HTML。画面を表示するときに src/main.ts が取り除く）
//
// 文章は src/data/llms.json で編集します。書籍・作品・ブログは、サイトと同じデータから作ります。
// メールアドレスや料金など、LLM に代わりに操作されると困る情報は載せません。
import fs from 'node:fs';
import path from 'node:path';
import { releaseLabel } from '../src/release.ts';

const ORIGIN = 'https://nagatani.me';
const PLACEHOLDER = '<!--static-content-->';
const DATA_DIR = path.resolve(import.meta.dirname, '../src/data');

const readData = (name) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));

/** 原稿とサイトのデータから、出力形式によらない内容を組み立てる */
export const buildContent = ({ llms, books, portal, sources }) => {
	const lists = {
		books: books.map(({ title, released }) => ({ text: `『${title}』（${releaseLabel(released)}）` })),
		projects: portal.projects.map(({ name, description }) => ({ text: `${name}: ${description}` })),
		blogs: sources.feeds.map(({ name, label, description }) => ({ text: `${name}（${label}）: ${description}` }))
	};
	return {
		...llms,
		sections: llms.sections.map(({ heading, paragraphs, list, items }) => ({
			heading,
			paragraphs,
			items: [
				...(lists[list] ?? []),
				...items.map(({ text, path: pathname }) => (pathname ? { text, url: ORIGIN + pathname } : { text }))
			]
		}))
	};
};

export const toMarkdown = ({ title, summary, notice, sections }) =>
	[
		`# ${title}`,
		`> ${summary}`,
		...notice,
		...sections.flatMap(({ heading, paragraphs, items }) => [
			`## ${heading}`,
			...paragraphs,
			items.map(({ text, url }) => (url ? `- [${text}](${url})` : `- ${text}`)).join('\n')
		])
	].join('\n\n') + '\n';

const escape = (text) =>
	text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const toHtml = ({ title, summary, notice, sections }) =>
	[
		'<main id="static-content">',
		`<h1>${escape(title)}</h1>`,
		...[summary, ...notice].map((text) => `<p>${escape(text)}</p>`),
		...sections.flatMap(({ heading, paragraphs, items }) => [
			`<h2>${escape(heading)}</h2>`,
			...paragraphs.map((text) => `<p>${escape(text)}</p>`),
			'<ul>',
			...items.map(({ text, url }) =>
				url ? `<li><a href="${escape(url)}">${escape(text)}</a></li>` : `<li>${escape(text)}</li>`
			),
			'</ul>'
		]),
		'</main>'
	].join('\n');

const loadContent = () =>
	buildContent({
		llms: readData('llms.json'),
		books: readData('books.json'),
		portal: readData('portal.json'),
		sources: readData('portal-sources.json')
	});

export default function llmsText() {
	return {
		name: 'llms-text',
		transformIndexHtml(html) {
			if (!html.includes(PLACEHOLDER)) throw new Error(`index.html に ${PLACEHOLDER} がありません`);
			return html.replace(PLACEHOLDER, () => toHtml(loadContent()));
		},
		generateBundle() {
			this.emitFile({ type: 'asset', fileName: 'llms.txt', source: toMarkdown(loadContent()) });
		},
		configureServer(server) {
			server.middlewares.use('/llms.txt', (request, response) => {
				response.setHeader('Content-Type', 'text/plain; charset=utf-8');
				response.end(toMarkdown(loadContent()));
			});
		}
	};
}
