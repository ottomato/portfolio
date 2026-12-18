// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://ottomato.github.io',
	base: '/portfolio/',
	vite: {
		build: {
			// LightningCSS folds `animation-timeline: view()/scroll()` into the `animation`
			// shorthand, which browsers reject. Keep CSS unminified so scroll animations work.
			cssMinify: false,
		},
	},
});
