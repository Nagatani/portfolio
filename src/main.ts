import { mount } from 'svelte';
import App from './App.svelte';
import './style/index.scss';

// JavaScript を実行しない環境に向けた概要を取り除く（scripts/llms-text.mjs を参照）
document.getElementById('static-content')?.remove();

const app = mount(App, {
	target: document.body,
	props: {}
});

export default app;
