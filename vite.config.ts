import { resolve } from 'path';
import { defineConfig } from 'vitest/config';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
	plugins: [
		dts({
			outDirs: 'lib',
			bundleTypes: true,
			include: ['src'],
			insertTypesEntry: true,
			clearPureImport: true,
			copyDtsFiles: true,
			aliasesExclude: [/^@types/],
		}),
	],
	build: {
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.ts'),
			name: 'NodeRestServer',
			fileName: (format) => `index.${format === 'es' ? 'mjs' : 'cjs'}`,
			formats: ['es', 'cjs'],
		},
		outDir: 'lib',
		minify: false,
		sourcemap: false,
		rollupOptions: {
			external: [...Object.keys(pkg.dependencies), /^node:/],
			output: {
				exports: 'named',
			},
		},
	},
	test: {
		globalSetup: './test/globalTestSetup.ts',
		include: ['./test/**/*.{test,spec}.ts'],
		coverage: {
			provider: 'v8',
			include: ['src/**/*'],
		},
	},
});
