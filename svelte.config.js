// svelte.config.js
import adapter from '@sveltejs/adapter-static';
import { APP_REDIRECTS } from './src/lib/redirects.js';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	trailingSlash: 'always',
	kit: {
		paths: {
			// Leave empty for a root deployment, or set BASE_PATH=/agweather for a subdirectory.
			base: process.env.BASE_PATH ?? ''
		},
		prerender: {
			entries: ['*', ...Object.keys(APP_REDIRECTS)]
		},
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			strict: true
		})
	}
};

export default config;