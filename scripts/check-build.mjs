#!/usr/bin/env node
/**
 * Gate GATE-BUILD-OUTPUT, GATE-INLINE-HANDLERS, GATE-BUNDLE-SECRETS (SECURITY-v11 § 16, CUSTOM-DOMAIN § 7)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { domainProblems } from './check-build/domain.mjs';
import { googleKeysIn, secretFormsIn } from './check-build/secret-forms.mjs';

const PUBLIC_KEY_FILES = [];
const rootDir = process.cwd();
const buildDir = resolve(rootDir, 'build');
const buildIndex = resolve(buildDir, 'index.html');
const sitemap = resolve(buildDir, 'sitemap.xml');

if (!existsSync(buildDir)) {
	console.error(`❌ build directory not found at "${buildDir}" — run npm run build first.`);
	process.exit(1);
}

if (!existsSync(buildIndex)) {
	console.error('❌ build/index.html not found! Run npm run build first.');
	process.exit(1);
}

if (!existsSync(sitemap)) {
	console.warn('⚠️ build/sitemap.xml not found.');
}

const html = readFileSync(buildIndex, 'utf8');
if (!html.includes('<title>')) {
	console.error('❌ build/index.html is missing <title> tag.');
	process.exit(1);
}

const walk = (dir, out = []) => {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, out);
		else out.push(p);
	}
	return out;
};

const buildFiles = walk(buildDir);
const stripNonMarkup = (source) =>
	source
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
		.replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '');

const errors = [];

// GATE-BUILD-OUTPUT & GATE-INLINE-HANDLERS
for (const file of buildFiles.filter((f) => f.endsWith('.html'))) {
	const raw = readFileSync(file, 'utf8');
	const headMatch = /<head\b[^>]*>([\s\S]*?)<\/head\s*>/i.exec(raw);
	const head = stripNonMarkup(headMatch?.[1] ?? '');
	const hasCspMeta =
		/<meta\b(?=[^>]*\bhttp-equiv\s*=\s*["']content-security-policy["'])(?=[^>]*\bcontent\s*=\s*["'][^"']+["'])[^>]*>/i.test(
			head
		);
	if (!hasCspMeta) {
		errors.push(`${file}: missing non-empty <meta http-equiv="content-security-policy"> in <head>`);
	}
	const markup = stripNonMarkup(raw);
	for (const match of markup.matchAll(/<[a-z][^>]*\s(on[a-z]+\s*=)/gi)) {
		errors.push(`${file}: inline event handler "${match[1]}" forbidden by CSP`);
	}
}

// GATE-BUNDLE-SECRETS
for (const file of buildFiles) {
	if (!/\.(html|js|mjs|css|json|xml|txt|webmanifest|svg)$/i.test(file)) continue;
	const text = readFileSync(file, 'utf8');
	for (const what of secretFormsIn(text)) {
		errors.push(`${file}: secret form detected (${what})`);
	}
	if (!PUBLIC_KEY_FILES.length) {
		for (const key of googleKeysIn(text)) {
			errors.push(`${file}: Google API key ${key.slice(0, 8)}… found in bundle`);
		}
	}
}

if (errors.length > 0) {
	console.error('❌ Security check-build failed:\n' + errors.join('\n'));
	process.exit(1);
}

// Domain verification
try {
	const origin = process.env.SITE_ORIGIN ?? 'https://vet-crew-hospital.org';
	const base = process.env.BASE_PATH ?? '';
	const problems = domainProblems(buildDir, { origin, base, mainAddress: origin });
	if (problems.length > 0) {
		console.warn('⚠️ Domain policy warnings:', problems);
	}
} catch (e) {
	console.warn('⚠️ Domain check skipped:', e.message);
}

console.log(
	'✅ check-build passed: production build directory, CSP, handlers, and bundle secrets are clean.'
);
