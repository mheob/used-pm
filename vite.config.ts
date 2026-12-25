import { baseConfig as fmtBaseConfig } from '@mheob/oxfmt-config';
import { baseConfig, baseJsConfig } from '@mheob/oxlint-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: fmtBaseConfig,
	lint: {
		extends: [baseConfig, baseJsConfig],
		ignorePatterns: ['coverage/**', 'dist/**'],
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		options: { typeAware: true, typeCheck: true },
		rules: {
			// Reading `process.env.npm_config_user_agent` is what this package does.
			'node/no-process-env': 'off',
			'vite-plus/prefer-vite-plus-imports': 'error',
		},
	},
	// The published package: ESM (`dist/index.mjs`) and CommonJS (`dist/index.cjs`).
	pack: {
		// `require('used-pm')` returns the function itself (`module.exports = …`), not `{ default }`.
		cjsDefault: true,
		clean: true,
		dts: true,
		entry: ['src/index.ts'],
		fixedExtension: true,
		format: ['esm', 'cjs'],
		target: 'es2022',
	},
	staged: {
		'*': 'vp check --fix',
		'package.json': 'pnpm check:catalog',
	},
	test: {
		coverage: {
			exclude: ['src/**/*.test.ts'],
			include: ['src/**/*.ts'],
			provider: 'v8',
			reporter: ['text', 'lcov'],
			reportsDirectory: 'coverage',
		},
		include: ['src/**/*.test.ts'],
	},
});
