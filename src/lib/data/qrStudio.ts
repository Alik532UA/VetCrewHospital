import type { OracalColor } from './oracal641Data';
import { getQrBgShapeById } from './qrBackgroundShapes';
import {
	REVIEW_FILES,
	WEBSITE_FILES,
	buildQrSvg,
	type PlaqueId,
	type QrBgTransform,
	type ReviewVariant,
	type ServiceId,
	type WebsiteVariant
} from './qrShowcase';

/** Усе, що потрібно, щоб намалювати або зберегти одну табличку. */
export interface QrPlaque {
	id: PlaqueId;
	/** Файл графіки (QR, іконка, напис); null — лише підкладка. */
	foregroundFile: string | null;
	bg: OracalColor;
	fg: OracalColor;
	showBg: boolean;
	transform: QrBgTransform;
}

/** Файли графіки за назвою: вміст без зовнішнього тега `<svg>`. */
export type QrForegrounds = Record<string, string>;

export const QR_FOREGROUND_FILES: string[] = [
	'wifi-nobg.svg',
	'instagram-nobg.svg',
	...Object.values(REVIEW_FILES).map((file) => file.nobg),
	...Object.values(WEBSITE_FILES).map((file) => file.nobg)
];

export function foregroundFileFor(
	id: ServiceId,
	reviewVariant: ReviewVariant,
	websiteVariant: WebsiteVariant
): string {
	if (id === 'reviews') return REVIEW_FILES[reviewVariant].nobg;
	if (id === 'website') return WEBSITE_FILES[websiteVariant].nobg;
	return `${id}-nobg.svg`;
}

export function extractSvgInner(svgText: string): string {
	return svgText
		.replace(/<svg[^>]*>/i, '')
		.replace(/<\/svg>/i, '')
		.trim();
}

export function renderPlaqueSvg(plaque: QrPlaque, foregrounds: QrForegrounds): string {
	const { shapeId, ...placement } = plaque.transform;
	return buildQrSvg({
		foregroundInnerSvg: plaque.foregroundFile ? (foregrounds[plaque.foregroundFile] ?? '') : '',
		bgColorHex: plaque.bg.hex,
		fgColorHex: plaque.fg.hex,
		showBg: plaque.showBg,
		shapeD: getQrBgShapeById(shapeId).d,
		...placement
	});
}

export function plaqueDataUri(plaque: QrPlaque, foregrounds: QrForegrounds): string {
	return `data:image/svg+xml;utf8,${encodeURIComponent(renderPlaqueSvg(plaque, foregrounds))}`;
}

function transformSuffix(t: QrBgTransform): string {
	return [
		t.rotation !== 0 ? `, ${t.rotation}deg` : '',
		t.flipX ? ', flip' : '',
		t.scale !== 1.0 ? `, ${Math.round(t.scale * 100)}%` : ''
	].join('');
}

/** Ім'я файлу окремої підкладки під плотер. */
export function templateFilename({ transform, bg }: QrPlaque): string {
	const shape = getQrBgShapeById(transform.shapeId);
	return `vet-crew-qr-plaque-background (${shape.nameEn}, ${bg.code}${transformSuffix(transform)})`;
}

/** Ім'я файлу таблички сервісу: варіант, форма, плівки й трансформація. */
export function serviceFilename(
	{ id, transform, bg, fg, showBg }: QrPlaque,
	reviewVariant: ReviewVariant,
	websiteVariant: WebsiteVariant
): string {
	const variant =
		id === 'reviews' ? `-${reviewVariant}` : id === 'website' ? `-${websiteVariant}` : '';
	const shape = getQrBgShapeById(transform.shapeId);
	const offset =
		transform.offsetX !== 0 || transform.offsetY !== 0
			? `, (${transform.offsetX},${transform.offsetY})`
			: '';
	const suffix = showBg ? `${transformSuffix(transform)}${offset}` : ', nobg';
	return `vet-crew-${id}${variant} (${shape.nameEn}, ${bg.code} + ${fg.code}${suffix})`;
}

/** Міняє елемент місцями з сусідом; на краю списку нічого не змінює. */
export function moveItem<T>(list: readonly T[], index: number, delta: -1 | 1): T[] {
	const next = [...list];
	const target = index + delta;
	if (target < 0 || target >= next.length) return next;
	[next[index], next[target]] = [next[target]!, next[index]!];
	return next;
}
