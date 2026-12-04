import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import {
	BADGE_OPTIONS,
	FAVICON_PRESETS,
	FAVICON_PROJECTS,
	OUTLINE_PAD_PATH,
	OUTLINE_TOE_PATHS,
	SITE_MARK_OPTIONS,
	SOLID_PAD_PATH,
	SOLID_TOE_PATHS,
	buildClientShowcaseVariants,
	buildFaviconSvg,
	getFaviconSvgModel,
	getSiteMarkPrimitives
} from './faviconShowcase';

describe('faviconShowcase data & unified SVG model', () => {
	it('includes all 7 ecosystem projects including vet-crew-store.org and vet-crew-donation.org', () => {
		const domains = FAVICON_PROJECTS.map((p) => p.domain);
		expect(domains).toContain('vet-crew.org');
		expect(domains).toContain('vet-crew-hospital.org');
		expect(domains).toContain('vet-crew-emergency.org');
		expect(domains).toContain('adoptananimal.in.ua');
		expect(domains).toContain('alik532ua.github.io/VetCrewGames/');
		expect(domains).toContain('vet-crew-store.org');
		expect(domains).toContain('vet-crew-donation.org');
		expect(FAVICON_PROJECTS).toHaveLength(7);

		expect(FAVICON_PROJECTS.map((p) => p.shortLabel)).toEqual([
			'Vet Crew',
			'Hospital',
			'Emergency',
			'Adopt an Animal',
			'Games',
			'Store',
			'Donation'
		]);
	});

	it('has matching static snapshot files for all existing projects', () => {
		for (const proj of FAVICON_PROJECTS) {
			if (proj.currentIconPath) {
				const filePath = `static${proj.currentIconPath}`;
				expect(existsSync(filePath), `Missing snapshot file: ${filePath}`).toBe(true);
			}
		}
	});

	it('has 4 outline toes and 4 solid toes plus outline/solid pad paths', () => {
		expect(OUTLINE_TOE_PATHS).toHaveLength(4);
		expect(SOLID_TOE_PATHS).toHaveLength(4);
		expect(OUTLINE_PAD_PATH.length).toBeGreaterThan(SOLID_PAD_PATH.length);
	});

	it('provides complete color palettes for every project in every preset', () => {
		expect(FAVICON_PRESETS.length).toBeGreaterThanOrEqual(6);
		for (const preset of FAVICON_PRESETS) {
			for (const proj of FAVICON_PROJECTS) {
				const colors = preset.colors[proj.id];
				expect(colors, `Missing ${proj.id} in preset ${preset.id}`).toBeDefined();
				expect(colors?.bg).toMatch(/^#[0-9a-fA-F]{6}$/);
				expect(colors?.toes).toMatch(/^#[0-9a-fA-F]{6}$/);
				expect(colors?.pad).toMatch(/^#[0-9a-fA-F]{6}$/);
			}
		}
	});

	it('covers every project defaultBadge in BADGE_OPTIONS and uses accurate coin label', () => {
		const optionIds = new Set(BADGE_OPTIONS.map((o) => o.id));
		for (const proj of FAVICON_PROJECTS) {
			expect(optionIds.has(proj.defaultBadge)).toBe(true);
		}
		const coinOption = BADGE_OPTIONS.find((o) => o.id === 'coin');
		expect(coinOption?.labelEn).toContain('Coin');
	});

	it('never contains forbidden 24/7 schedule wording in project or preset copy', () => {
		const serialized = JSON.stringify({ FAVICON_PROJECTS, FAVICON_PRESETS });
		expect(serialized).not.toMatch(/24\/7|цілодобов/i);
	});

	it('generates 16 distinct client showcase variations per project', () => {
		const variants = buildClientShowcaseVariants('vet-crew-store');
		expect(variants).toHaveLength(16);
		const ids = new Set(variants.map((v) => v.id));
		expect(ids.size).toBe(16);
	});

	it('keeps distinct toe and pad colors in solid two-tone mode in getFaviconSvgModel and buildFaviconSvg', () => {
		const duoColors = FAVICON_PRESETS.find((p) => p.id === 'duotone-paw')!.colors['vet-crew']!;
		const model = getFaviconSvgModel({
			style: 'solid',
			shape: 'squircle',
			colors: duoColors,
			badge: 'none'
		});
		expect(model.pawLayers).toHaveLength(1);
		expect(model.pawLayers[0]?.toesFill).toBe(duoColors.toes);
		expect(model.pawLayers[0]?.padFill).toBe(duoColors.pad);

		const svg = buildFaviconSvg({
			style: 'solid',
			shape: 'squircle',
			colors: duoColors,
			badge: 'none'
		});
		expect(svg).toContain(`fill="${duoColors.toes}"`);
		expect(svg).toContain(`fill="${duoColors.pad}"`);
	});

	it('builds valid XML-escaped 512x512 SVG markup for outline, duotone-inner, solid, transparent, and badged modes', () => {
		const presetColors = FAVICON_PRESETS[0]!.colors['vet-crew-hospital']!;

		const outlineSvg = buildFaviconSvg(
			{
				style: 'outline',
				shape: 'transparent',
				colors: presetColors,
				badge: 'none'
			},
			'Vet & <Crew> "Title"'
		);
		expect(outlineSvg).toContain('<title>Vet &amp; &lt;Crew&gt; "Title"</title>');
		expect(outlineSvg).toContain('viewBox="0 0 512 512"');
		expect(outlineSvg).toContain('fill-rule="evenodd"');
		expect(outlineSvg).not.toContain('subbrand-badge');
		expect(outlineSvg).not.toContain('<circle cx="256" cy="256" r="244"');

		const solidSquircleBadged = buildFaviconSvg({
			style: 'solid',
			shape: 'squircle',
			colors: presetColors,
			badge: 'cross'
		});
		expect(solidSquircleBadged).toContain('rx="116"');
		expect(solidSquircleBadged).toContain('id="subbrand-badge"');

		const duotoneRing = buildFaviconSvg({
			style: 'duotone-inner',
			shape: 'ring',
			colors: presetColors,
			badge: 'bag'
		});
		expect(duotoneRing).toContain('fill="none" stroke=');
		expect(duotoneRing).toContain(presetColors.innerFill);
	});

	it('includes green-gold-icons preset and valid per-site individual marks for all 7 projects', () => {
		const greenGold = FAVICON_PRESETS.find((p) => p.id === 'green-gold-icons');
		expect(greenGold).toBeDefined();
		expect(greenGold?.recommendedMarkMode).toBe('site-icon');

		const markIds = new Set(SITE_MARK_OPTIONS.map((o) => o.id));
		for (const proj of FAVICON_PROJECTS) {
			expect(markIds.has(proj.defaultMark)).toBe(true);
			const palette = greenGold?.colors[proj.id];
			expect(palette?.bg).toBe('#598F3A');
			expect(palette?.toes).toBe('#FFB327');
		}

		const palette = greenGold!.colors['vet-crew-store']!;
		const nonPawMarks = SITE_MARK_OPTIONS.map((o) => o.id).filter((id) => id !== 'paw');
		for (const mark of nonPawMarks) {
			expect(getSiteMarkPrimitives(mark, palette.toes, palette.bg).length).toBeGreaterThan(0);
			const model = getFaviconSvgModel({
				style: 'solid',
				shape: 'squircle',
				colors: palette,
				badge: 'none',
				mark
			});
			expect(model.pawLayers).toHaveLength(0);
			expect(model.siteMarkPrimitives.length).toBeGreaterThan(0);

			const svg = buildFaviconSvg({
				style: 'solid',
				shape: 'squircle',
				colors: palette,
				badge: 'none',
				mark
			});
			expect(svg).toContain('id="site-mark"');
			expect(svg).toContain(palette.bg);
			expect(svg).toContain(palette.toes);
		}

		// House and Coin contain the 5-part miniature Vet Crew paw (4 toes + pad) + outer shape
		expect(getSiteMarkPrimitives('house', palette.toes, palette.bg).length).toBe(6);
		expect(getSiteMarkPrimitives('coin', palette.toes, palette.bg).length).toBe(7);

		// Angular marks (bolt, tshirt, house, siren dome) use rounded line joins for uniform rounded corners
		for (const angularMark of ['emergency-bolt', 'tshirt', 'house', 'emergency-siren'] as const) {
			const primitives = getSiteMarkPrimitives(angularMark, palette.toes, palette.bg);
			const roundedPaths = primitives.filter(
				(p) => p.tag === 'path' && p.strokeLinejoin === 'round'
			);
			expect(roundedPaths.length).toBeGreaterThan(0);
		}
	});
});
