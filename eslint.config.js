import prettier from 'eslint-config-prettier';
import path from 'node:path';
import { includeIgnoreFile } from '@eslint/compat';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';
import { loadConfig } from '@sveltejs/load-config';

const svelteConfig = (await loadConfig('./', { traverse: false }))?.config;

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser,
				svelteConfig
			}
		}
	},
	{
		rules: {
			'no-eval': 'error',
			'no-implied-eval': 'error',
			'no-new-func': 'error',
			'no-script-url': 'error',
			'svelte/no-navigation-without-resolve': 'off',
			'svelte/prefer-svelte-reactivity': 'error',
			'svelte/no-inspect': 'error',
			'svelte/valid-compile': 'error',
			'@typescript-eslint/no-explicit-any': 'error',
			'svelte/require-each-key': 'error',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }
			]
		}
	},
	{
		files: ['src/lib/components/JsonLd.svelte'],
		rules: {
			// JSON-LD вставляється через jsonLdScript() з екрануванням <, >, &, U+2028, U+2029 (SECURITY-v11 § 5.3)
			'svelte/no-at-html-tags': 'off'
		}
	},
	{
		files: ['src/lib/components/ContactLinks.svelte'],
		rules: {
			// Статичні SVG-шляхи іконок у вихідному коді; перевіряється HTML_ALLOWLIST у src/security.test.ts (SECURITY-v11 § 5.2)
			'svelte/no-at-html-tags': 'off'
		}
	},
	{
		files: ['src/lib/components/brand/wallpaper/WallpaperPreview.svelte'],
		rules: {
			// Локально збудований SVG із safeHex() та статичними SVG-ресурсами; перевіряється HTML_ALLOWLIST у src/security.test.ts (SECURITY-v11 § 5.2)
			'svelte/no-at-html-tags': 'off'
		}
	},
	{
		files: ['src/**/*.{ts,js,svelte}'],
		ignores: ['src/**/*.{test,spec}.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					paths: [
						{
							name: 'svelte/store',
							message: 'Use Svelte 5 Runes instead of svelte/store (SVELTE-CORE § 1.1).'
						},
						{
							name: '$app/stores',
							message: 'Use $app/state instead of $app/stores (SVELTE-CORE § 1.8).'
						}
					]
				}
			]
		}
	}
);
