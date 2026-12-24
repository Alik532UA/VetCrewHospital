import logoPaths from '../assets/logo-paths.json';
import vetcrewLogoPaths from '../assets/vetcrew-logo-paths.json';
import { ANIMALS, type AnimalCategory, type AnimalIconStyle, type AnimalItem } from './animals';

export type WallpaperDevice = 'pc' | 'phone';
export type WallpaperResolution = 'fhd' | '2k' | '4k';
export type WallpaperSymbol = 'vetcrew' | 'hospital' | 'butterfly' | 'animal';
export type BadgeShape = 'none' | 'circle' | 'square';

export interface WallpaperColors {
	bg: string;
	badgeBg: string;
	toes: string;
	pad: string;
	vetCrew: string;
	hospital: string;
	butterfly: string;
	animal: string;
}

/** Колір із палітри бренду, який пропонує студія. */
export interface WallpaperSwatch {
	hex: string;
	name: string;
	textColor: string;
}

export interface WallpaperPreset extends WallpaperColors {
	id: string;
	nameUk: string;
	nameEn: string;
	descUk: string;
	descEn: string;
	badge: BadgeShape;
}

export interface WallpaperSpec {
	width: number;
	height: number;
	symbol: WallpaperSymbol;
	badge: BadgeShape;
	/** Розмір знака у відсотках меншої сторони екрана. */
	scale: number;
	colors: WallpaperColors;
	/** Вміст SVG тварини без зовнішнього тега; порожній, доки файл вантажиться. */
	animalInner: string;
}

export const BUTTERFLY_PATH_D =
	'M145.67,128.27c6.5-8.68,11.89-18.24,19.03-26.47,14.64-16.9,46.38-45.5,70.29-32.34,21.57,11.87,12.85,54.35,5.17,72.8-10.58,25.4-26.93,49.67-55.04,56.97-.63,6.11,2.1,10.89,1.59,17.59-.29,3.84-3.37,12.35-6.64,14.35-2.63,1.6-6.24.41-7.93,2.07-1.17,1.15-5.19,15.08-6.61,18.39-6.7,15.57-25.58,41.91-45.75,32.03-11.96-5.86-12.52-22.52-12.15-33.93.1-3.09,2.45-6.35-.45-8.43-18.62,9.62-42.88,17.49-64.05,16.01-58.05-4.04-25.68-72.76,12.06-85.03.64-.21,2.27.36,1.47-1.49-.41-.94-12.57-11.2-14.96-14.04-20.46-24.34-32.56-69.39-29.9-100.84,4.33-51.24,45.32-52.67,75.38-18.64,29.34,33.22,47,84.97,47.48,129.02l-3.08-.6c-15.61-36.43-31.12-82.64-59.84-110.96-6.37-6.28-22.93-20.67-30.51-10.39-8.45,11.46-2.9,53.1.72,67.16,5.54,21.46,12.66,36,28.7,51.3,2.59,2.47,11.15,7.62,11,11.03-.12,2.74-9.23,5.66-11.83,7.11-13.05,7.23-26.65,17.45-31.91,32.09-14.82,41.28,52.18,19.82,70.43,12.43,5.7-2.31,10.76-7.11,17.33-6.18,1.07,11.75-4.35,23.84-3,35.5,1.69,14.65,13.74,6.48,19.96,0,8.26-8.59,23.58-32.86,20.83-44.8-.68-2.96-3.7-4.87-3.83-9.24-.45-14.69,15.02-13.6,24.09-17.92,17.84-8.49,36.02-41.6,39.5-60.5,1.39-7.54,4.9-30.69-7.02-30.1-14.5.71-45.65,32.06-56.05,43.04-2.91,3.08-14.9,19.02-17.98,19.03-5.49-9.13-3.3-21.16-4.53-31.5-1.3-10.96-5.9-19.75-7.75-29.26-1.4-7.21,3.3-8.09,7.65-3.64,3.27,3.34,8.12,18.4,8.12,22.88v15.5Z';

/** Готові набори кольорів для робочих місць. */
export const WALLPAPER_PRESETS: WallpaperPreset[] = [
	{
		id: 'admin-graphite',
		nameUk: 'Адміністратор (Графіт)',
		nameEn: 'Administrator (Graphite)',
		descUk: 'Стильний темний графіт з весняним лаймом',
		descEn: 'Dark graphite with spring lime',
		bg: '#262626',
		toes: '#93C84A',
		pad: '#93C84A',
		vetCrew: '#93C84A',
		hospital: '#93C84A',
		butterfly: '#93C84A',
		animal: '#93C84A',
		badge: 'none',
		badgeBg: '#13371B'
	},
	{
		id: 'hospital-valentyna',
		nameUk: 'Валентина (Смарагд)',
		nameEn: 'Valentyna (Emerald)',
		descUk: 'Фірмовий зелений фон з чистим білим знаком',
		descEn: 'Brand green with pure white emblem',
		bg: '#598F3A',
		toes: '#FFFFFF',
		pad: '#FFFFFF',
		vetCrew: '#FFFFFF',
		hospital: '#FFFFFF',
		butterfly: '#FFFFFF',
		animal: '#FFFFFF',
		badge: 'none',
		badgeBg: '#13371B'
	},
	{
		id: 'accountant-gold',
		nameUk: 'Бухгалтер (Золото)',
		nameEn: 'Accountant (Gold)',
		descUk: 'Теплий золотий бурштин з контрастним темним лого',
		descEn: 'Warm amber gold with dark emblem',
		bg: '#FFB327',
		toes: '#262626',
		pad: '#262626',
		vetCrew: '#262626',
		hospital: '#262626',
		butterfly: '#262626',
		animal: '#262626',
		badge: 'none',
		badgeBg: '#13371B'
	},
	{
		id: 'canonical-deep',
		nameUk: 'Глибокий ліс (Канон)',
		nameEn: 'Deep Forest (Canonical)',
		descUk: 'Темно-зелений фон, біла лапа та золотий напис',
		descEn: 'Dark green with white paw & gold lettering',
		bg: '#13371B',
		toes: '#FFFFFF',
		pad: '#FFFFFF',
		vetCrew: '#FFB327',
		hospital: '#598F3A',
		butterfly: '#FFB327',
		animal: '#FFB327',
		badge: 'none',
		badgeBg: '#598F3A'
	},
	{
		id: 'light-minimal',
		nameUk: 'Світлий мінімалізм',
		nameEn: 'Light Minimal',
		descUk: 'Легкий чистий фон зі смарагдовим акцентом',
		descEn: 'Light background with emerald accents',
		bg: '#E5E5E5',
		toes: '#13371B',
		pad: '#13371B',
		vetCrew: '#13371B',
		hospital: '#598F3A',
		butterfly: '#598F3A',
		animal: '#13371B',
		badge: 'none',
		badgeBg: '#FFFFFF'
	},
	{
		id: 'night-stealth',
		nameUk: 'Нічний монохром',
		nameEn: 'Night Stealth',
		descUk: 'Ультратемний нічний інтерфейс із золотим неоном',
		descEn: 'Stealth dark background with warm gold',
		bg: '#0A130C',
		toes: '#FFB327',
		pad: '#FFB327',
		vetCrew: '#FFB327',
		hospital: '#FFB327',
		butterfly: '#FFB327',
		animal: '#FFB327',
		badge: 'none',
		badgeBg: '#13371B'
	}
];

export const WALLPAPER_RESOLUTIONS = {
	pc: {
		fhd: { width: 1920, height: 1080, label: 'FHD (1920 × 1080)' },
		'2k': { width: 2560, height: 1440, label: '2K QHD (2560 × 1440)' },
		'4k': { width: 3840, height: 2160, label: '4K UHD (3840 × 2160)' }
	},
	phone: {
		fhd: { width: 1080, height: 1920, label: 'FHD (1080 × 1920)' },
		'2k': { width: 1440, height: 2560, label: '2K QHD (1440 × 2560)' },
		'4k': { width: 2160, height: 3840, label: '4K UHD (2160 × 3840)' }
	}
} as const;

/**
 * Шпалери показуються через {@html}, тому в розмітку йде лише колір виду #rrggbb.
 */
function safeHex(color: string): string {
	return /^#[0-9a-f]{6}$/i.test(color) ? color : '#000000';
}

/** Вміст SVG тварини без зовнішнього тега й власних заливок: колір задає студія. */
export function extractAnimalInner(svg: string): string {
	return svg
		.replace(/<\?xml[\s\S]*?\?>/i, '')
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<svg[^>]*>/i, '')
		.replace(/<\/svg>/i, '')
		.replace(/fill="[^"]*"/gi, '');
}

export function animalFilePath(animal: AnimalItem, style: AnimalIconStyle): string {
	return `brand/animals/${style === 'linear' ? 'linear/' : ''}${encodeURIComponent(animal.file)}`;
}

export function filterAnimals(category: AnimalCategory | 'all', search: string): AnimalItem[] {
	const q = search.trim().toLowerCase();
	return ANIMALS.filter(
		(item) =>
			(category === 'all' || item.category === category) &&
			(!q ||
				item.nameUk.toLowerCase().includes(q) ||
				item.nameEn.toLowerCase().includes(q) ||
				item.num.includes(q))
	);
}

/** Ім'я файлу без розширення. */
export function wallpaperFilename(
	symbol: WallpaperSymbol,
	animalId: string,
	style: AnimalIconStyle,
	device: WallpaperDevice,
	resolution: WallpaperResolution
): string {
	const names: Record<WallpaperSymbol, string> = {
		vetcrew: 'vet-crew',
		hospital: 'vet-crew-hospital',
		butterfly: 'vet-crew-butterfly',
		animal: `vet-crew-${animalId}${style === 'linear' ? '-linear' : ''}`
	};
	return `${names[symbol]}-wallpaper-${device}-${resolution}`;
}

function buildBadge({ width: W, height: H, badge }: WallpaperSpec, size: number, fill: string) {
	if (badge === 'circle') {
		return `<circle cx="${W / 2}" cy="${H / 2}" r="${size * 0.55}" fill="${fill}"/>`;
	}
	if (badge === 'square') {
		const side = size * 1.1;
		return `<rect x="${(W - side) / 2}" y="${(H - side) / 2}" width="${side}" height="${side}" rx="${side * 0.12}" fill="${fill}"/>`;
	}
	return '';
}

export function buildWallpaperSvg(spec: WallpaperSpec): string {
	const { width: W, height: H, symbol, animalInner } = spec;
	const targetSize = (Math.min(W, H) * spec.scale) / 100;
	const colors = Object.fromEntries(
		Object.entries(spec.colors).map(([key, color]) => [key, safeHex(color)])
	) as unknown as WallpaperColors;

	const badgeSvg = buildBadge(spec, targetSize, colors.badgeBg);
	let symbolContent = '';

	if (symbol === 'hospital') {
		const k = targetSize / 970.62;
		const tx = (W - targetSize) / 2;
		const ty = (H - targetSize) / 2;

		symbolContent = `
			<g id="wallpaper-symbol" transform="translate(${tx}, ${ty}) scale(${k})">
				<g id="logo-content" transform="translate(0, 6.15)">
					<g id="paw-toes" fill="${colors.toes}">
						<path d="${logoPaths['paw-toe-right'].d}"/>
						<path d="${logoPaths['paw-toe-center-right'].d}"/>
						<path d="${logoPaths['paw-toe-center-left'].d}"/>
						<path d="${logoPaths['paw-toe-left'].d}"/>
					</g>
					<path id="paw-pad" fill="${colors.pad}" d="${logoPaths['paw-pad'].d}"/>
					<path id="text-vet-crew" fill="${colors.vetCrew}" d="${logoPaths['text-vet-crew'].d}"/>
					<path id="text-hospital" fill="${colors.hospital}" d="${logoPaths['text-hospital'].d}"/>
				</g>
			</g>`;
	} else if (symbol === 'vetcrew') {
		const k = targetSize / 4096;
		const tx = (W - targetSize) / 2;
		const ty = (H - targetSize) / 2;

		symbolContent = `
			<g id="wallpaper-symbol" transform="translate(${tx}, ${ty}) scale(${k})">
				<g id="vet-crew-content">
					<g id="paw-toes" fill="${colors.toes}">
						<path fill-rule="evenodd" d="${vetcrewLogoPaths.paths['paw-toe-left']}"/>
						<path fill-rule="evenodd" d="${vetcrewLogoPaths.paths['paw-toe-center-left']}"/>
						<path fill-rule="evenodd" d="${vetcrewLogoPaths.paths['paw-toe-center-right']}"/>
						<path fill-rule="evenodd" d="${vetcrewLogoPaths.paths['paw-toe-right']}"/>
					</g>
					<path id="paw-pad" fill="${colors.pad}" fill-rule="evenodd" d="${vetcrewLogoPaths.paths['paw-pad']}"/>
					<path id="text-vet-crew" fill="${colors.vetCrew}" fill-rule="evenodd" d="${vetcrewLogoPaths.paths['text-vet-crew']}"/>
				</g>
			</g>`;
	} else if (symbol === 'butterfly') {
		const k = targetSize / 300;
		const bW = 260 * k;
		const bH = 300 * k;
		const tx = (W - bW) / 2;
		const ty = (H - bH) / 2;

		symbolContent = `
			<g id="wallpaper-symbol" transform="translate(${tx}, ${ty}) scale(${k})">
				<path fill="${colors.butterfly}" d="${BUTTERFLY_PATH_D}"/>
			</g>`;
	} else if (symbol === 'animal') {
		const k = targetSize / 2048;
		const tx = (W - targetSize) / 2;
		const ty = (H - targetSize) / 2;

		symbolContent = `
			<g id="wallpaper-symbol" transform="translate(${tx}, ${ty}) scale(${k})" fill="${colors.animal}">
				${animalInner}
			</g>`;
	}

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
	<title>Vet Crew Wallpaper</title>
	<rect x="0" y="0" width="${W}" height="${H}" fill="${colors.bg}"/>
	${badgeSvg}
	${symbolContent}
</svg>`;
}
