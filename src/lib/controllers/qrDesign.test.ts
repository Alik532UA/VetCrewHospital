import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { QrDesign } from './qrDesign.svelte';
import { requireOracalColor } from '../data/steleStudio';
import {
	DEFAULT_BG_TRANSFORM,
	DEFAULT_QR_CONFIG,
	parseQrConfig,
	serializeQrConfig
} from '../data/qrShowcase';
import {
	QR_FOREGROUND_FILES,
	extractSvgInner,
	foregroundFileFor,
	moveItem,
	renderPlaqueSvg,
	serviceFilename,
	templateFilename
} from '../data/qrStudio';

let design: QrDesign;

beforeEach(() => {
	design = new QrDesign();
});

describe('qrStudio: чиста логіка', () => {
	it('кожен файл графіки існує і знаходиться за сервісом', () => {
		expect(new Set(QR_FOREGROUND_FILES).size).toBe(7);
		for (const file of QR_FOREGROUND_FILES) {
			expect(fs.existsSync(`static/brand/qr/${file}`), file).toBe(true);
		}
		expect(foregroundFileFor('wifi', 'reviews', 'v2')).toBe('wifi-nobg.svg');
		expect(foregroundFileFor('instagram', 'reviews', 'v2')).toBe('instagram-nobg.svg');
		expect(foregroundFileFor('reviews', 'google-reviews', 'v2')).toBe('google-reviews-nobg.svg');
		expect(foregroundFileFor('website', 'reviews', 'v1')).toBe('website-nobg.svg');
	});

	it('знімає зовнішній тег svg', () => {
		expect(extractSvgInner('<svg viewBox="0 0 1 1">\n<path d="M0 0"/>\n</svg>\n')).toBe(
			'<path d="M0 0"/>'
		);
	});

	it('міняє сусідів місцями і не виходить за край', () => {
		expect(moveItem(['a', 'b', 'c'], 0, 1)).toEqual(['b', 'a', 'c']);
		expect(moveItem(['a', 'b', 'c'], 0, -1)).toEqual(['a', 'b', 'c']);
		expect(moveItem(['a', 'b', 'c'], 2, 1)).toEqual(['a', 'b', 'c']);
	});

	it('ім’я файлу називає форму, плівки та лише змінені параметри', () => {
		const plain = { ...DEFAULT_BG_TRANSFORM, shapeId: 'shape-classic', scale: 1 };
		design.setSharedTransform({ ...plain, offsetX: 0, offsetY: 0 });
		expect(templateFilename(design.template)).toMatch(
			/^vet-crew-qr-plaque-background \([^,]+, 020M\)$/
		);
		design.setSharedTransform({ rotation: 90, flipX: true, scale: 1.2, offsetX: 5 });
		expect(serviceFilename(design.servicePlaque('reviews'), 'vidhuk', 'v2')).toMatch(
			/^vet-crew-reviews-vidhuk \([^,]+, 021M \+ 060M, 90deg, flip, 120%, \(5,0\)\)$/
		);
		design.withBg = false;
		expect(serviceFilename(design.servicePlaque('wifi'), 'vidhuk', 'v2')).toMatch(
			/^vet-crew-wifi \([^,]+, 063M \+ 060M, nobg\)$/
		);
	});

	it('табличка фарбує графіку вибраною плівкою, а без фону не малює підкладку', () => {
		const files = { 'wifi-nobg.svg': '<path fill="#13371b" d="M0 0"/>' };
		const plaque = design.servicePlaque('wifi');
		const svg = renderPlaqueSvg(plaque, files);
		expect(svg).toContain('id="container-bg"');
		expect(svg).toContain(`fill="${plaque.fg.hex}" d="M0 0"`);
		expect(renderPlaqueSvg({ ...plaque, showBg: false }, files)).not.toContain('container-bg');
		expect(renderPlaqueSvg(design.template, files)).not.toContain('M0 0"');
	});
});

describe('QrDesign', () => {
	it('стартує зі стандартної конфігурації і повертається до неї', () => {
		const initial = design.token;
		expect(initial).toBe(serializeQrConfig(DEFAULT_QR_CONFIG));
		design.moveService(0, 1);
		design.withBg = false;
		design.sharedFgColor = requireOracalColor('010M');
		design.setCardTransform('wifi', { rotation: 45 });
		expect(design.token).not.toBe(initial);
		design.reset();
		expect(design.token).toBe(initial);
	});

	it('спільний колір міняє всі таблички, окремий — лише свою', () => {
		design.sharedFgColor = requireOracalColor('010M');
		expect(design.servicePlaque('wifi').fg.code).toBe('010M');
		design.syncFgColors = false;
		design.sharedFgColor = requireOracalColor('091M');
		design.cardFgColors.website = requireOracalColor('070M');
		expect(design.servicePlaque('wifi').fg.code).toBe('010M');
		expect(design.servicePlaque('website').fg.code).toBe('070M');
		design.syncFgColors = true;
		expect(design.servicePlaque('website').fg.code).toBe('091M');
	});

	it('синхронна форма змінюється з будь-якої таблички', () => {
		design.setCardTransform('wifi', { rotation: 45 });
		expect(design.sharedBgTransform.rotation).toBe(45);
		expect(design.template.transform.rotation).toBe(45);

		design.syncBgShapes = false;
		design.setCardTransform('wifi', { rotation: 90 });
		design.setSharedTransform({ rotation: 10 });
		expect(design.servicePlaque('wifi').transform.rotation).toBe(90);
		expect(design.servicePlaque('website').transform.rotation).toBe(45);

		design.applyShapeToAll();
		expect(design.servicePlaque('website').transform.rotation).toBe(10);
	});

	it('імпорт і серіалізація повертають ту саму конфігурацію', () => {
		design.syncBgShapes = false;
		design.syncFgColors = false;
		design.setCardTransform('reviews', { shapeId: 'shape-classic', scale: 1.3 });
		design.cardFgColors.wifi = requireOracalColor('091M');
		design.moveService(3, -1);
		const { token } = design;
		const parsed = parseQrConfig(token);
		if (!parsed.success) throw new Error(parsed.error);
		design.reset();
		design.applyParsed(parsed.data);
		expect(design.token).toBe(token);
	});
});
