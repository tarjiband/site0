import adapter from '@sveltejs/adapter-netlify';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  kit: { adapter: adapter({ edge: false, split: true }) },
  preprocess: [vitePreprocess()]
};
