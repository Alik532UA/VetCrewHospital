import { beforeEach, describe, expect, it } from 'vitest';
import { SteleDesign, type SteleSharedState } from './steleDesign.svelte';
import {
	DEFAULT_STELE_CONFIG_TOKEN,
	STELE_ORACAL_PRESETS,
	generateSteleSvg,
	getSteleLayout,
	parseSteleConfig
} from '../data/directorySteleData';
import {
	STELE_STAGE_COLORS,
	buildSteleFilmSpec,
	findStageThemeByHex,
	fontSizeForIcon,
	iconSizeForFont,
	requireOracalColor
} from '../data/steleStudio';

let shared: SteleSharedState;
let design: SteleDesign;

beforeEach(() => {
	shared = { textCase: 'titlecase', customSelectedColor: null };
	design = new SteleDesign(shared);
});

describe('steleStudio: чиста логіка', () => {
	it("тримає зв'язані розміри в межах повзунків", () => {
		expect(fontSizeForIcon(44)).toBe(22);
		expect(fontSizeForIcon(28)).toBe(14);
		expect(fontSizeForIcon(100)).toBe(34);
		expect(iconSizeForFont(22)).toBe(44);
		expect(iconSizeForFont(34)).toBe(65);
		expect(iconSizeForFont(5)).toBe(28);
	});

	it('знаходить тему тла за кольором незалежно від регістру', () => {
		expect(findStageThemeByHex('#00783f')).toBe('grass');
		expect(findStageThemeByHex('#F0F3EF')).toBe('light');
		expect(findStageThemeByHex('#123456')).toBeUndefined();
	});

	it('специфікація називає артикули всіх трьох шарів', () => {
		const spec = buildSteleFilmSpec({
			bg: requireOracalColor('068M'),
			fg: requireOracalColor('060M'),
			border: requireOracalColor('091M'),
			width: 600,
			borderThickness: 7
		});
		expect(spec).toContain("• Фон стели (основа): 068M Grass green (Трав'яний зелений)");
		expect(spec).toContain('• Зовнішня рамка: 091M');
		expect(spec).toContain('600 × 800 мм');
		expect(spec).toContain('Товщина рамки: 7 мм');
		expect(() => requireOracalColor('999X')).toThrow();
	});

	it('розкладка заповнює стелу рівно сімома рядками', () => {
		const layout = getSteleLayout(design.config);
		const bottom = 800 - 5 - 10 - 14;
		expect(layout.topY).toBe(40 + 5 + 10 + 14);
		expect(layout.topY + layout.rowH * 7).toBeCloseTo(bottom);
		expect(layout.iconX).toBe(35);
		expect(layout.textX).toBe(35 + 65 + 14);
		expect(layout.arrowX + layout.arrowSize).toBe(420 - 35);
	});
});

describe('SteleDesign', () => {
	it('стартує з офіційної конфігурації', () => {
		expect(design.token).toBe(DEFAULT_STELE_CONFIG_TOKEN);
		expect(design.activePresetId).toBe('lime-forest');
		expect(generateSteleSvg(design.config)).toContain('ORACAL 641 063M');
	});

	it("масштабує шрифт та іконки разом лише коли вони зв'язані", () => {
		design.setIconSize(40);
		expect(design.fontSize).toBe(30);
		design.isSizeLinked = true;
		design.setIconSize(50);
		expect(design.fontSize).toBe(25);
		design.setFontSize(20);
		expect(design.iconSize).toBe(40);
	});

	it('вибір шару передає його колір у спільну палітру', () => {
		design.selectTarget('fg');
		expect(shared.customSelectedColor).toBe(design.fgOracal.hex);
		design.selectTarget('stage');
		expect(shared.customSelectedColor).toBe(STELE_STAGE_COLORS.light);
		design.stageTheme = 'checker';
		design.selectTarget('stage');
		expect(shared.customSelectedColor).toBe('transparent');
		design.clearSelection();
		expect(design.activeColorTarget).toBeNull();
		expect(shared.customSelectedColor).toBeNull();
	});

	it('фарбує вибраний шар і відв’язує рамку, коли змінено саме її', () => {
		const gold = requireOracalColor('091M');
		design.isBorderLinked = true;
		design.selectTarget('border');
		design.applyOracalColor(gold);
		expect(design.isBorderLinked).toBe(false);
		expect(design.config.borderOracalCode).toBe('091M');
		expect(design.config.fgOracalCode).toBe('613M');
		expect(design.activePresetId).toBe('custom');
	});

	it('зовнішній колір діє на останній вибраний шар', () => {
		design.selectTarget('bg');
		design.applyExternalColor(requireOracalColor('010M').hex.toLowerCase());
		expect(design.bgOracal.code).toBe('010M');
		design.applyExternalColor('#123456');
		expect(design.bgOracal.code).toBe('010M');

		design.selectTarget('border');
		design.applyExternalColor('transparent');
		expect(design.borderThickness).toBe(0);

		design.selectTarget('stage');
		design.applyExternalColor('#123456');
		expect(design.activeStageBgHex).toBe('#123456');
		design.applyExternalColor('transparent');
		expect(design.stageTheme).toBe('checker');
		expect(design.activeStageBgHex).toBeNull();
	});

	it('перемикач тла замінює довільний колір із палітри', () => {
		design.selectTarget('stage');
		design.applyExternalColor('#123456');
		design.setStageTheme('white');
		expect(design.activeStageBgHex).toBe('#FFFFFF');
		expect(shared.customSelectedColor).toBe('#FFFFFF');
	});

	it('інверсія міняє фон і графіку, пресет повертає пару', () => {
		design.invertColors();
		expect([design.bgOracal.code, design.fgOracal.code]).toEqual(['613M', '063M']);
		expect(design.activeBorderOracal.code).toBe('063M');
		const preset = STELE_ORACAL_PRESETS[0]!;
		design.applyPreset(preset);
		expect([design.bgOracal.code, design.fgOracal.code]).toEqual([preset.bgCode, preset.fgCode]);
		expect(design.activePresetId).toBe(preset.id);
	});

	it('імпорт і повторна серіалізація дають ту саму конфігурацію', () => {
		const official = parseSteleConfig(DEFAULT_STELE_CONFIG_TOKEN);
		if (!official.success) throw new Error(official.error);
		design.applyParsed({
			...official.data,
			width: 600,
			textCase: 'uppercase',
			bgOracalCode: '060M'
		});
		expect(shared.textCase).toBe('uppercase');
		const again = parseSteleConfig(design.token);
		expect(again.success && again.data.width).toBe(600);
		expect(again.success && again.data.textCase).toBe('uppercase');
		expect(again.success && again.data.bgOracalCode).toBe('060M');
	});
});
