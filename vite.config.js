import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import llmsText from './scripts/llms-text.mjs';

export default defineConfig({
	plugins: [
		// preprocess などの設定は svelte.config.js を参照
		svelte(),
		// JavaScript を実行しない環境や LLM に向けた概要（llms.txt と index.html）
		llmsText()
	],
	build: {
		outDir: 'dist/client'
	},
	server: {
		host: '0.0.0.0'
	}
});
