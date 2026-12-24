/** Усі теми тла прев'ю, які вміє StageBgSwitcher (стандартні та плівки ORACAL). */
export const STAGE_THEMES = [
	'checker',
	'light',
	'emerald',
	'dark',
	'white',
	'grey',
	'grass',
	'forest',
	'yellow',
	'gold',
	'black'
] as const;

export type StageTheme = (typeof STAGE_THEMES)[number];

export function toStageTheme(raw: unknown, fallback: StageTheme = 'checker'): StageTheme {
	const id = typeof raw === 'string' ? raw.trim() : '';
	return STAGE_THEMES.find((theme) => theme === id) ?? fallback;
}
