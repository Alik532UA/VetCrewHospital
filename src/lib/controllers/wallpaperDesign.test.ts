import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { WallpaperDesign } from './wallpaperDesign.svelte';
import { ANIMALS } from '../data/animals';
import {
	BUTTERFLY_PATH_D,
	WALLPAPER_PRESETS,
	animalFilePath,
	extractAnimalInner,
	filterAnimals
} from '../data/wallpaperStudio';

let design: WallpaperDesign;

beforeEach(() => {
	design = new WallpaperDesign();
});

describe('Файли тварин', () => {
	it.each(['solid', 'linear'] as const)('%s: усі існують і не містять активного коду', (style) => {
		for (const animal of ANIMALS) {
			const file = `static/${decodeURIComponent(animalFilePath(animal, style))}`;
			expect(fs.existsSync(file), file).toBe(true);
			const inner = extractAnimalInner(fs.readFileSync(file, 'utf8'));
			expect(inner, file).toContain('<path');
			expect(inner, file).not.toMatch(
				/<\/?svg|<\?xml|<!--|fill="|<script|<foreignObject|\son\w+=/i
			);
		}
	});

	it('фільтр поєднує категорію з пошуком за назвою або номером', () => {
		expect(filterAnimals('all', '')).toHaveLength(ANIMALS.length);
		expect(filterAnimals('birds', '').every((a) => a.category === 'birds')).toBe(true);
		expect(filterAnimals('all', ' ПАПУГА ').map((a) => a.id)).toContain('parrot');
		expect(filterAnimals('all', 'cockatoo').map((a) => a.id)).toEqual(['cockatoo']);
		expect(filterAnimals('all', '01').map((a) => a.id)).toContain('parrot');
		expect(filterAnimals('reptiles', 'cockatoo')).toEqual([]);
	});
});

describe('WallpaperDesign', () => {
	it('розмір SVG відповідає пристрою та роздільній здатності', () => {
		expect(design.svg).toContain('viewBox="0 0 3840 2160" width="3840" height="2160"');
		design.device = 'phone';
		design.resolution = 'fhd';
		expect(design.svg).toContain('viewBox="0 0 1080 1920" width="1080" height="1920"');
	});

	it('ім’я файлу називає знак, пристрій і роздільну здатність', () => {
		expect(design.filename).toBe('vet-crew-wallpaper-pc-4k');
		design.symbolType = 'hospital';
		design.device = 'phone';
		design.resolution = '2k';
		expect(design.filename).toBe('vet-crew-hospital-wallpaper-phone-2k');
		design.symbolType = 'butterfly';
		expect(design.filename).toBe('vet-crew-butterfly-wallpaper-phone-2k');
		design.symbolType = 'animal';
		expect(design.filename).toBe('vet-crew-owl-wallpaper-phone-2k');
		design.animalIconStyle = 'linear';
		expect(design.filename).toBe('vet-crew-owl-linear-wallpaper-phone-2k');
	});

	it('кожен знак малюється своїми кольорами', () => {
		expect(design.svg).toContain('id="text-vet-crew"');
		expect(design.svg).not.toContain('id="text-hospital"');

		design.symbolType = 'hospital';
		design.colors.hospital = '#112233';
		expect(design.svg).toMatch(/id="text-hospital" fill="#112233"/);

		design.symbolType = 'butterfly';
		expect(design.svg).toContain(`<path fill="#FFB327" d="${BUTTERFLY_PATH_D}"/>`);

		design.symbolType = 'animal';
		expect(design.svg).not.toContain('M1 2');
		design.addAnimalSvg(design.animalKey, '<path d="M1 2"/>');
		expect(design.svg).toContain('<path d="M1 2"/>');
	});

	it('підкладка масштабується разом зі знаком', () => {
		expect(design.svg).not.toContain('#13371B');
		design.logoScale = 50;
		design.badgeShape = 'circle';
		expect(design.svg).toContain('<circle cx="1920" cy="1080" r="594" fill="#13371B"/>');
		design.badgeShape = 'square';
		expect(design.svg).toMatch(/<rect x="1326" y="486" width="1188(\.0+\d)?" height="1188/);
	});

	it('пресет задає всі кольори й форму, а подальша зміна не псує пресет', () => {
		const preset = WALLPAPER_PRESETS.find((p) => p.id === 'canonical-deep')!;
		design.badgeShape = 'circle';
		design.applyPreset(preset);
		expect(design.badgeShape).toBe('none');
		expect(design.svg).toContain(`fill="${preset.bg}"`);
		design.colors.bg = '#000001';
		expect(preset.bg).toBe('#13371B');
	});

	it('у розмітку для {@html} не потрапляє нічого, крім кольору #rrggbb', () => {
		design.badgeShape = 'circle';
		for (const symbol of ['vetcrew', 'hospital', 'butterfly', 'animal'] as const) {
			design.symbolType = symbol;
			for (const key of Object.keys(design.colors) as (keyof typeof design.colors)[]) {
				design.colors[key] = '"/><script>alert(1)</script>';
			}
			expect(design.svg).not.toContain('script');
		}
	});
});
