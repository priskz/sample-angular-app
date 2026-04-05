/// <reference types="vitest" />
import { defineConfig } from 'vite'
import angular from '@analogjs/vite-plugin-angular'
import { resolve } from 'path'

export default defineConfig({
	plugins: [angular()],
	resolve: {
		alias: {
			'~': resolve(__dirname, 'src'),
		},
	},
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['src/test-setup.mjs'],
		include: ['src/**/*.spec.ts'],
		reporters: ['default'],
		coverage: {
			provider: 'v8',
			include: ['src/app/**/*.ts'],
			exclude: ['src/app/**/*.spec.ts', 'src/app/**/index.ts'],
			reporter: ['text', 'text-summary'],
		},
	},
})
