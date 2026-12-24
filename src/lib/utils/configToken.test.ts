import { describe, expect, it } from 'vitest';
import {
	clampedNumber,
	fromBase64,
	readConfigObject,
	readTokenFromUrl,
	toBase64
} from './configToken';
import {
	generateSteleSvg,
	getOracalColorByCode,
	parseSteleConfig
} from '../data/directorySteleData';
import { buildQrSvg, parseQrConfig } from '../data/qrShowcase';
import { getQrBgShapeById } from '../data/qrBackgroundShapes';

const XSS = '"/><script>alert(1)</script><img src=x onerror=alert(1)>';
const stele = (payload: unknown) => parseSteleConfig(`VCH1:${toBase64(JSON.stringify(payload))}`);
const qr = (payload: unknown) => parseQrConfig(`VQR1:${toBase64(JSON.stringify(payload))}`);

describe('configToken', () => {
	it('кодує та розкодовує українською без втрат, у тому ж форматі, що й раніше', () => {
		const text = '{"n":"Їжак — 12 мм ’"}';
		expect(toBase64(text)).toBe(Buffer.from(text, 'utf8').toString('base64'));
		expect(fromBase64(toBase64(text))).toBe(text);
	});

	it('пошкоджений ввід повертає причину і ніколи не кидає виняток', () => {
		const opts = { prefix: 'VCH1', param: 'stele' };
		expect(readConfigObject('', opts)).toEqual({ ok: false, reason: 'empty' });
		for (const bad of ['?stele=%E0%A4%A', '?stele=%', 'VCH1:', 'VCH1:@@@', 'VCH1:abc', 'текст']) {
			expect(readConfigObject(bad, opts)).toEqual({ ok: false, reason: 'unreadable' });
		}
		for (const bad of ['null', '5', '[1]', '"рядок"']) {
			expect(readConfigObject(bad, opts)).toEqual({ ok: false, reason: 'not-an-object' });
		}
	});

	it('знаходить токен і в запиті, і в хеші посилання', () => {
		expect(readTokenFromUrl({ search: '?qr=A', hash: '#qr?qr=B' }, 'qr')).toBe('A');
		expect(readTokenFromUrl({ search: '', hash: '#qr-codes?qr=VQR1%3AeyJ2%2B' }, 'qr')).toBe(
			'VQR1:eyJ2+'
		);
		expect(readTokenFromUrl({ search: '?stele=A', hash: '#qr' }, 'qr')).toBeNull();
	});

	it('clampedNumber не пропускає NaN та нескінченність', () => {
		expect(clampedNumber(50, 0, 40, 22)).toBe(40);
		expect(clampedNumber(undefined, 0, 40, 22)).toBe(22);
		expect(clampedNumber('abc', 0, 40, 22)).toBe(22);
		expect(clampedNumber(Infinity, 0, 40, 22)).toBe(22);
	});
});

describe('Чужий JSON не потрапляє в згенерований SVG', () => {
	it('стела: розмітка в коді плівки відхиляється', () => {
		for (const key of ['bg', 'fg', 'bc']) {
			expect(stele({ w: 420, [key]: XSS }).success).toBe(false);
		}
	});

	it('стела: нечислові відступи та кут не дають NaN у координатах', () => {
		const parsed = stele({ w: 420, sp: XSS, vp: {}, aa: 'x', tc: XSS });
		expect(parsed.success).toBe(true);
		if (!parsed.success) return;
		const color = (code: string) => getOracalColorByCode(code)!.hex;
		const svg = generateSteleSvg({
			...parsed.data,
			height: 800,
			bgColor: color(parsed.data.bgOracalCode),
			fgColor: color(parsed.data.fgOracalCode),
			borderColor: color(parsed.data.borderOracalCode)
		});
		expect(svg).not.toContain('NaN');
		expect(svg).not.toContain('<script');
	});

	it('стела: сирий JSON з isBorderLinked: false лишає рамку окремою', () => {
		const parsed = parseSteleConfig('{"width":420,"isBorderLinked":false}');
		expect(parsed.success && parsed.data.isBorderLinked).toBe(false);
	});

	it('QR: сторонні значення замінюються відомими', () => {
		const parsed = qr({
			v: 1,
			st: `x ${XSS}`,
			fg: XSS,
			bg: { background: 5, wifi: XSS, instagram: { a: 1 }, reviews: ['021M'] },
			fgs: { wifi: XSS },
			bt: { s: XSS, r: 'NaN', sc: XSS, ox: XSS }
		});
		expect(parsed.success).toBe(true);
		if (!parsed.success) return;
		const { data } = parsed;
		expect(data.stageTheme).toBe('checker');
		expect(data.sharedFgCode).toBe('060M');
		expect(data.cardBgCodes).toEqual({
			background: '020M',
			wifi: '063M',
			instagram: '021M',
			reviews: '021M',
			website: '010M'
		});
		expect(data.cardFgCodes.wifi).toBe('060M');
		expect(JSON.stringify(data)).not.toContain('script');
	});

	it('QR: нескінченний кут повороту не ламає підкладку', () => {
		const parsed = parseQrConfig('{"v":1,"bt":{"s":"shape-classic","r":1e999}}');
		expect(parsed.success).toBe(true);
		if (!parsed.success) return;
		const t = parsed.data.sharedBgTransform;
		expect(t.rotation).toBe(0);
		const svg = buildQrSvg({
			...t,
			bgColorHex: '#fff',
			fgColorHex: '#000',
			showBg: true,
			shapeD: getQrBgShapeById(t.shapeId).d
		});
		expect(svg).not.toContain('NaN');
	});
});
