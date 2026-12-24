import { getOracalColorByCode, type OracalColor } from './oracal641Data';

/** Шари макета, які можна вибрати й перефарбувати; `stage` — тло прев'ю навколо стели. */
export type SteleTarget = 'bg' | 'fg' | 'border' | 'stage';

export const STELE_TARGET_NAMES: Record<SteleTarget, { uk: string; en: string }> = {
	bg: { uk: 'Фон стели', en: 'Base' },
	fg: { uk: 'Графіка', en: 'Graphics' },
	border: { uk: 'Рамка', en: 'Border' },
	stage: { uk: 'Тло прев’ю', en: 'Preview background' }
};

export const STELE_ARROW_SHORTCUTS = [
	{ deg: 0, labelUk: 'Праворуч', labelEn: 'Right', icon: '→' },
	{ deg: 45, labelUk: 'Вниз-праворуч', labelEn: 'Down-Right', icon: '↘' },
	{ deg: 90, labelUk: 'Вниз', labelEn: 'Down', icon: '↓' },
	{ deg: 180, labelUk: 'Ліворуч', labelEn: 'Left', icon: '←' },
	{ deg: 270, labelUk: 'Вгору', labelEn: 'Up', icon: '↑' }
];

/** Кольори тла прев'ю: плівки ORACAL і типові стіни клініки. */
export const STELE_STAGE_COLORS: Record<string, string> = {
	white: '#FFFFFF',
	grey: '#E5E7EB',
	dark: '#181C19',
	grass: '#00783F',
	emerald: '#003C24',
	forest: '#005236',
	yellow: '#E8A700',
	gold: '#796532',
	black: '#060607',
	light: '#f0f3ef'
};

export function findStageThemeByHex(hex: string): string | undefined {
	const wanted = hex.toLowerCase();
	return Object.entries(STELE_STAGE_COLORS).find(([, h]) => h.toLowerCase() === wanted)?.[0];
}

/** Зв'язані розміри: шрифт — половина висоти іконки, у межах повзунків. */
export function fontSizeForIcon(iconSize: number): number {
	return Math.max(14, Math.min(34, Math.round(iconSize * 0.5)));
}

export function iconSizeForFont(fontSize: number): number {
	return Math.max(28, Math.min(65, Math.round(fontSize * 2)));
}

export function requireOracalColor(code: string): OracalColor {
	const color = getOracalColorByCode(code);
	if (!color) throw new Error(`Немає плівки ORACAL 641 ${code}`);
	return color;
}

/** Текст специфікації плівок для друкарні або плотера. */
export function buildSteleFilmSpec({
	bg,
	fg,
	border,
	width,
	borderThickness
}: {
	bg: OracalColor;
	fg: OracalColor;
	border: OracalColor;
	width: number;
	borderThickness: number;
}): string {
	return `Специфікація плівок для виготовлення покажчика (Vet Crew Hospital):
• Серія матеріалу: ORACAL® 641 Economy Cal (Matt)
• Фон стели (основа): ${bg.code} ${bg.nameEn} (${bg.nameUk}) — sRGB ${bg.r} ${bg.g} ${bg.b} [${bg.hex}]
• Графіка (текст, іконки, лінії): ${fg.code} ${fg.nameEn} (${fg.nameUk}) — sRGB ${fg.r} ${fg.g} ${fg.b} [${fg.hex}]
• Зовнішня рамка: ${border.code} ${border.nameEn} (${border.nameUk}) [${border.hex}]
• Фізичні габарити: ${width} × 800 мм
• Товщина рамки: ${borderThickness} мм`;
}
