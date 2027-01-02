// @vitest-environment node
// src/security.test.ts — GATE-SECURITY-SOURCES (SECURITY-v11 § 5, § 6, § 12.1, § 13, § 16)
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import ts from 'typescript';
import { parse } from 'svelte/compiler';
import { loadConfig } from '@sveltejs/load-config';
import { STORAGE_PREFIX } from '#lib/services/storage.ts';
import { jsonLdScript } from '#lib/security/jsonLd.ts';

/** `{@html}` поза помічниками безпеки — лише з причиною. Ключ: `файл: вираз`. */
const HTML_ALLOWLIST: Record<string, string> = {
	'src/lib/components/ContactLinks.svelte: item.svg':
		'статичні SVG-шляхи іконок у вихідному коді, без зовнішніх чи користувацьких даних',
	'src/lib/components/brand/wallpaper/WallpaperPreview.svelte: design.svg':
		'локально збудований SVG із safeHex() та статичними SVG-файлами з власного asset()'
};
const SAFE_HTML_CALLS = new Set(['sanitizeHtml', 'jsonLdScript']);

const keyWords = (key: string) =>
	key
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
const TOKEN_WORDS = new Set(['token', 'tokens', 'jwt', 'credential', 'credentials']);
const isTokenKey = (key: string) => {
	const words = keyWords(key);
	return (
		words.some((word) => TOKEN_WORDS.has(word)) ||
		words.at(-1) === 'session' ||
		words.slice(-2).join(' ') === 'session id'
	);
};

const walk = (dir: string, out: string[] = []): string[] => {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, out);
		else out.push(p.split('\\').join('/'));
	}
	return out;
};
const files = walk('src').filter(
	(f) => /\.(ts|js|svelte)$/.test(f) && !/\.(test|spec)\.[jt]s$/.test(f)
);
const read = (f: string) => readFileSync(f, 'utf8');

type SvelteNode = { type?: string; start: number; end: number; [key: string]: unknown };
const MARKUP =
	/^(?:Fragment|Text|Comment|Component|Attribute|SpreadAttribute|RegularElement|SlotElement|TitleElement|Svelte\w+|\w+Block|\w+Tag|\w+Directive)$/;

function svelteNodes(node: unknown, out: SvelteNode[] = []): SvelteNode[] {
	if (Array.isArray(node)) node.forEach((n) => svelteNodes(n, out));
	else if (node && typeof node === 'object') {
		if (typeof (node as SvelteNode).type === 'string') out.push(node as SvelteNode);
		for (const [key, value] of Object.entries(node)) {
			if (key !== 'parent') svelteNodes(value, out);
		}
	}
	return out;
}

function codeOf(file: string): ts.SourceFile[] {
	const text = read(file);
	if (!file.endsWith('.svelte')) {
		return [ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)];
	}
	const ast = parse(text, { modern: true }) as unknown as Record<string, SvelteNode | null>;
	const parts = [ast.instance, ast.module]
		.filter((s): s is SvelteNode => !!s)
		.map((s) => {
			const content = s.content as SvelteNode;
			return text.slice(content.start, content.end);
		});
	const found = svelteNodes(ast.fragment)
		.filter((n) => MARKUP.test(n.type ?? ''))
		.flatMap((n) =>
			Object.entries(n).flatMap(([key, value]) =>
				key === 'parent' || key === 'metadata' ? [] : Array.isArray(value) ? value : [value]
			)
		)
		.filter(
			(e): e is SvelteNode =>
				!!e &&
				typeof e === 'object' &&
				!MARKUP.test((e as SvelteNode).type ?? 'Text') &&
				typeof (e as SvelteNode).start === 'number'
		);
	const unique = [...new Map(found.map((e) => [`${e.start}:${e.end}`, e])).values()];
	const roots = unique.filter(
		(e) => !unique.some((o) => o !== e && o.start <= e.start && e.end <= o.end)
	);
	const exprs = roots.map((e) =>
		e.type === 'VariableDeclaration'
			? `${text.slice(e.start, e.end)};`
			: `(${text.slice(e.start, e.end)});`
	);
	return [...parts, exprs.join('\n')].map((code, i) =>
		ts.createSourceFile(`${file}#${i}.ts`, code, ts.ScriptTarget.Latest, true)
	);
}

function nodesOf(sf: ts.SourceFile): ts.Node[] {
	const out: ts.Node[] = [];
	const visit = (n: ts.Node) => {
		out.push(n);
		n.forEachChild(visit);
	};
	visit(sf);
	return out;
}

const calleeText = (n: ts.CallExpression | ts.NewExpression) => n.expression.getText();
const unwrap = (e: ts.Expression): ts.Expression =>
	ts.isParenthesizedExpression(e) ||
	ts.isAsExpression(e) ||
	ts.isSatisfiesExpression(e) ||
	ts.isNonNullExpression(e)
		? unwrap(e.expression)
		: e;
const modulePath = (file: string, spec: string) =>
	(spec.startsWith('.')
		? join(dirname(file), spec)
		: spec === '#lib'
			? 'src/lib/index.ts'
			: spec.replace(/^#lib\//, 'src/lib/')
	)
		.split('\\')
		.join('/');
const isSecurityModule = (file: string, spec: string) =>
	/^src\/lib\/security(?:\/|\.[jt]s$|$)/.test(modulePath(file, spec));
const isStorageModule = (file: string, spec: string) =>
	/^src\/lib\/services\/storage(?:\.[jt]s)?$/.test(modulePath(file, spec));

const loaded = await loadConfig('./', { traverse: false });
const kitConfig =
	loaded && 'config' in loaded
		? (loaded.config as {
				csrf?: Record<string, unknown>;
				csp?: { directives?: Record<string, string[]> };
			})
		: undefined;

describe('безпека джерел та ізоляція сховища (SECURITY-v11)', () => {
	it('storage prefix унікальний і закінчується підкресленням', () => {
		expect(STORAGE_PREFIX).toMatch(/^vetcrewhospital(-dev)?_$/);
		expect(STORAGE_PREFIX.endsWith('_')).toBe(true);
	});

	it('перевірка жива: джерела знайдено', () => {
		expect(files.length).toBeGreaterThan(0);
	});

	it('немає eval, Function, рядкового таймера, document.write (§ 13)', () => {
		const GLOBAL = String.raw`^(?:window\.|globalThis\.|self\.)?`;
		const FUNCTION = new RegExp(`${GLOBAL}Function$`);
		const EVAL = new RegExp(`${GLOBAL}(?:eval|document\\.write(?:ln)?)$`);
		const TIMER = new RegExp(`${GLOBAL}set(?:Timeout|Interval)$`);
		const bad: string[] = [];
		for (const f of files) {
			for (const n of codeOf(f).flatMap(nodesOf)) {
				if ((ts.isNewExpression(n) || ts.isCallExpression(n)) && FUNCTION.test(calleeText(n))) {
					bad.push(`${f}: ${calleeText(n)}(рядок)`);
				}
				if (!ts.isCallExpression(n)) continue;
				const callee = calleeText(n);
				if (EVAL.test(callee)) bad.push(`${f}: ${callee}()`);
				const first = n.arguments[0];
				if (
					TIMER.test(callee) &&
					first &&
					(ts.isStringLiteralLike(first) || ts.isTemplateExpression(first))
				) {
					bad.push(`${f}: ${callee}(рядок)`);
				}
			}
		}
		expect(bad, bad.join('\n')).toEqual([]);
	});

	it('{@html} — лише через sanitizeHtml / jsonLdScript або з причиною в HTML_ALLOWLIST (§ 5)', () => {
		const bad: string[] = [];
		const seen = new Set<string>();
		for (const f of files.filter((x) => x.endsWith('.svelte'))) {
			const text = read(f);
			const imported = new Map<string, string>();
			for (const d of codeOf(f).flatMap((sf) => sf.statements.filter(ts.isImportDeclaration))) {
				if (
					!ts.isStringLiteral(d.moduleSpecifier) ||
					!isSecurityModule(f, d.moduleSpecifier.text)
				) {
					continue;
				}
				const bindings = d.importClause?.namedBindings;
				if (bindings && ts.isNamespaceImport(bindings)) {
					for (const name of SAFE_HTML_CALLS) imported.set(`${bindings.name.text}.${name}`, name);
				}
				if (bindings && ts.isNamedImports(bindings)) {
					for (const s of bindings.elements) {
						imported.set(s.name.text, (s.propertyName ?? s.name).text);
					}
				}
			}
			for (const n of svelteNodes(parse(text, { modern: true }).fragment)) {
				if (n.type !== 'HtmlTag') continue;
				const e = n.expression as SvelteNode;
				const expr = text.slice(e.start, e.end);
				const callee = e.type === 'CallExpression' ? (e.callee as SvelteNode) : null;
				if (/JSON\.stringify/.test(expr)) {
					bad.push(`${f}: JSON-LD без jsonLdScript — ${expr}`);
				} else if (
					callee &&
					SAFE_HTML_CALLS.has(imported.get(text.slice(callee.start, callee.end)) ?? '')
				) {
					continue;
				} else if (`${f}: ${expr}` in HTML_ALLOWLIST) {
					seen.add(`${f}: ${expr}`);
				} else {
					bad.push(`${f}: {@html ${expr}} без санітизації й без причини в HTML_ALLOWLIST`);
				}
			}
		}
		for (const key of Object.keys(HTML_ALLOWLIST)) {
			if (!seen.has(key))
				bad.push(`${key}: запис у HTML_ALLOWLIST, якому вже нічого не відповідає`);
		}
		expect(bad, bad.join('\n')).toEqual([]);
	});

	it('jsonLdScript екранує <, >, &, U+2028 і U+2029 (§ 5.3)', () => {
		const out = jsonLdScript({ name: '</script><script>&\u2028\u2029' });
		expect(out).toBe(
			'<script type="application/ld+json">{"name":"\\u003c/script\\u003e\\u003cscript\\u003e\\u0026\\u2028\\u2029"}</script>'
		);
	});

	it('токени й сесії не пишуться у Web Storage (§ 3.1)', () => {
		const TOKEN_VALUE = /token|jwt|credential/i;
		const bad: string[] = [];
		for (const f of files) {
			const units = codeOf(f);
			const nodes = units.flatMap(nodesOf);
			const values = new Map<string, ts.Expression>();
			for (const n of nodes) {
				if (!ts.isVariableDeclaration(n) || !ts.isIdentifier(n.name) || !n.initializer) continue;
				const init = unwrap(n.initializer);
				values.set(n.name.text, init);
				if (ts.isObjectLiteralExpression(init)) {
					for (const p of init.properties) {
						if (
							ts.isPropertyAssignment(p) &&
							(ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))
						) {
							values.set(`${n.name.text}.${p.name.text}`, p.initializer);
						}
					}
				}
			}
			const keyText = (key: ts.Expression | undefined, whole = true, depth = 0): string | null => {
				if (!key || depth > 5) return null;
				const e = unwrap(key);
				if (ts.isStringLiteralLike(e)) return e.text;
				if (ts.isTemplateExpression(e)) {
					return (
						e.head.text +
						e.templateSpans
							.map((s) => (keyText(s.expression, false, depth + 1) ?? '') + s.literal.text)
							.join('')
					);
				}
				if (ts.isBinaryExpression(e) && e.operatorToken.kind === ts.SyntaxKind.PlusToken) {
					return (
						(keyText(e.left, false, depth + 1) ?? '') + (keyText(e.right, false, depth + 1) ?? '')
					);
				}
				const name =
					ts.isElementAccessExpression(e) && ts.isStringLiteralLike(e.argumentExpression)
						? `${e.expression.getText()}.${e.argumentExpression.text}`
						: e.getText();
				const bound = values.get(name);
				if (bound) return keyText(bound, whole, depth + 1);
				return whole &&
					(ts.isIdentifier(e) ||
						ts.isPropertyAccessExpression(e) ||
						ts.isElementAccessExpression(e))
					? name
					: null;
			};
			const facade = new Set<string>();
			for (const d of units.flatMap((sf) => sf.statements.filter(ts.isImportDeclaration))) {
				if (!ts.isStringLiteral(d.moduleSpecifier) || !isStorageModule(f, d.moduleSpecifier.text)) {
					continue;
				}
				const clause = d.importClause;
				const bindings = clause?.namedBindings;
				if (clause?.name) facade.add(clause.name.text);
				if (bindings && ts.isNamespaceImport(bindings)) facade.add(bindings.name.text);
				if (bindings && ts.isNamedImports(bindings)) {
					for (const s of bindings.elements) facade.add(s.name.text);
				}
			}
			const targetOf = (e: ts.Expression, depth = 0): ts.Expression => {
				const u = unwrap(e);
				const bound = ts.isIdentifier(u) && depth < 5 ? values.get(u.text) : undefined;
				return bound ? targetOf(bound, depth + 1) : u;
			};
			const rootOf = (e: ts.Expression): string | null =>
				ts.isIdentifier(e)
					? e.text
					: ts.isPropertyAccessExpression(e) ||
						  ts.isElementAccessExpression(e) ||
						  ts.isCallExpression(e)
						? rootOf(e.expression)
						: null;
			const isStorage = (e: ts.Expression) => {
				const target = targetOf(e);
				const root = rootOf(target);
				return (root !== null && facade.has(root)) || /storage/i.test(target.getText());
			};
			const carriesToken = (n: ts.Node | undefined): boolean =>
				!!n &&
				(((ts.isIdentifier(n) || ts.isPrivateIdentifier(n)) && TOKEN_VALUE.test(n.text)) ||
					(n.forEachChild((c) => (carriesToken(c) ? true : undefined)) ?? false));
			for (const n of nodes) {
				if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression)) {
					const method = n.expression.name.text;
					if (
						!['setItem', 'set', 'setJSON'].includes(method) ||
						!isStorage(n.expression.expression)
					) {
						continue;
					}
					const target = n.expression.expression.getText();
					const key = keyText(n.arguments[0]);
					if (key !== null && isTokenKey(key)) bad.push(`${f}: ${target}.${method}('${key}')`);
					else if (carriesToken(n.arguments[1])) {
						bad.push(
							`${f}: ${target}.${method}(…, ${n.arguments[1]?.getText() ?? ''}) — значення є токеном`
						);
					}
				}
				if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
					const left = n.left;
					if (!ts.isElementAccessExpression(left) && !ts.isPropertyAccessExpression(left)) continue;
					const target = targetOf(left.expression).getText();
					const key = ts.isElementAccessExpression(left)
						? keyText(left.argumentExpression)
						: left.name.text;
					if (!/^(?:window\.|globalThis\.|self\.)?(?:local|session)Storage$/.test(target)) continue;
					if ((key !== null && isTokenKey(key)) || carriesToken(n.right)) {
						bad.push(`${f}: ${target}['${key ?? '…'}'] = …`);
					}
				}
			}
		}
		expect(bad, bad.join('\n')).toEqual([]);
	});

	it('CSRF-перевірку походження не вимкнено (§ 2.3)', () => {
		const csrf: Record<string, unknown> = { ...(kitConfig?.csrf ?? {}) };
		const bad: string[] = [];
		if (csrf.checkOrigin !== undefined) {
			bad.push("csrf.checkOrigin видалено у SvelteKit 3; вимкнення — це trustedOrigins: ['*']");
		}
		if (Array.isArray(csrf.trustedOrigins) && csrf.trustedOrigins.includes('*')) {
			bad.push("csrf.trustedOrigins містить '*'");
		}
		expect(bad, bad.join('\n')).toEqual([]);
	});

	it('static meta-CSP не містить заборонених директив frame-ancestors, report-uri, sandbox (§ 12.1)', () => {
		const directives = kitConfig?.csp?.directives ?? {};
		const forbidden = ['frame-ancestors', 'report-uri', 'sandbox'].filter(
			(d) => directives[d] !== undefined
		);
		expect(forbidden, `не підтримуються у <meta http-equiv>: ${forbidden.join(', ')}`).toEqual([]);
		expect(directives['script-src']).not.toContain('unsafe-inline');
	});
});
