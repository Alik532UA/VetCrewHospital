import {
	getOracalColorByCode,
	getOracalColorByHex,
	getSteleLayout,
	serializeSteleConfig,
	type OracalColor,
	type SteleConfig,
	type SteleOracalPreset,
	type SteleParsedConfig,
	type SteleTextCase
} from '../data/directorySteleData';
import {
	STELE_STAGE_COLORS,
	findStageThemeByHex,
	fontSizeForIcon,
	iconSizeForFont,
	requireOracalColor,
	type SteleTarget
} from '../data/steleStudio';

/** Значення, спільні з батьківським розділом (`bind:` у DirectoryStele). */
export interface SteleSharedState {
	textCase: SteleTextCase;
	customSelectedColor: string | null;
}

/** Стан студії навігаційної стели: розміри в міліметрах, плівки ORACAL, вибраний шар. */
export class SteleDesign {
	readonly height = 800;
	readonly cornerRadius = 22;
	#shared: SteleSharedState;

	width = $state<number>(420);
	borderThickness = $state<number>(10);
	borderOffset = $state<number>(5);
	isSizeLinked = $state<boolean>(false);
	iconSize = $state<number>(65);
	fontSize = $state<number>(30);
	dividerThickness = $state<number>(3);
	dividerInset = $state<number>(30);
	sidePadding = $state<number>(20);
	verticalPadding = $state<number>(14);
	/** 0° — праворуч, далі за годинниковою стрілкою. */
	arrowAngle = $state<number>(0);

	activePresetId = $state<string>('lime-forest');
	bgOracal = $state.raw<OracalColor>(requireOracalColor('063M'));
	fgOracal = $state.raw<OracalColor>(requireOracalColor('613M'));
	borderOracal = $state.raw<OracalColor>(requireOracalColor('613M'));
	isBorderLinked = $state<boolean>(false);
	activeBorderOracal = $derived(this.isBorderLinked ? this.fgOracal : this.borderOracal);

	activeColorTarget = $state<SteleTarget | null>(null);
	lastTarget = $state<SteleTarget>('bg');
	stageTheme = $state<string>('light');
	customStageBg = $state<string | null>(null);
	activeStageBgHex = $derived(this.customStageBg ?? STELE_STAGE_COLORS[this.stageTheme] ?? null);

	config = $derived.by<SteleConfig>(() => ({
		width: this.width,
		height: this.height,
		iconSize: this.iconSize,
		fontSize: this.fontSize,
		dividerThickness: this.dividerThickness,
		dividerInset: this.dividerInset,
		sidePadding: this.sidePadding,
		verticalPadding: this.verticalPadding,
		arrowAngle: this.arrowAngle,
		bgColor: this.bgOracal.hex,
		fgColor: this.fgOracal.hex,
		borderColor: this.activeBorderOracal.hex,
		borderOffset: this.borderOffset,
		borderThickness: this.borderThickness,
		textCase: this.textCase,
		bgOracalCode: this.bgOracal.code,
		fgOracalCode: this.fgOracal.code,
		borderOracalCode: this.activeBorderOracal.code
	}));
	layout = $derived(getSteleLayout(this.config));
	token = $derived(serializeSteleConfig(this.config, this.isBorderLinked));

	constructor(shared: SteleSharedState) {
		this.#shared = shared;
	}

	get textCase(): SteleTextCase {
		return this.#shared.textCase;
	}

	set textCase(value: SteleTextCase) {
		this.#shared.textCase = value;
	}

	setIconSize(value: number) {
		this.iconSize = value;
		if (this.isSizeLinked) this.fontSize = fontSizeForIcon(value);
	}

	setFontSize(value: number) {
		this.fontSize = value;
		if (this.isSizeLinked) this.iconSize = iconSizeForFont(value);
	}

	selectTarget(target: SteleTarget) {
		this.activeColorTarget = target;
		this.lastTarget = target;
		this.#syncToParent();
	}

	clearSelection() {
		this.activeColorTarget = null;
		this.#shared.customSelectedColor = null;
	}

	#syncToParent() {
		const target = this.activeColorTarget;
		if (target === 'stage') {
			this.#shared.customSelectedColor =
				this.stageTheme === 'checker' ? 'transparent' : (this.activeStageBgHex ?? '#f0f3ef');
		} else {
			this.#shared.customSelectedColor = target ? this.#layerHex(target) : null;
		}
	}

	#layerHex(target: Exclude<SteleTarget, 'stage'>): string {
		if (target === 'bg') return this.bgOracal.hex;
		return target === 'fg' ? this.fgOracal.hex : this.activeBorderOracal.hex;
	}

	/** Фарбує вибраний (або останній вибраний) шар плівкою з каталогу. */
	applyOracalColor(color: OracalColor) {
		const target = this.activeColorTarget ?? this.lastTarget;
		if (target === 'stage') {
			this.customStageBg = color.hex;
			this.stageTheme = findStageThemeByHex(color.hex) ?? this.stageTheme;
		} else {
			this.activePresetId = 'custom';
			if (target === 'bg') {
				this.bgOracal = color;
			} else if (target === 'fg') {
				this.fgOracal = color;
				if (this.isBorderLinked) this.borderOracal = color;
			} else {
				this.borderOracal = color;
				this.isBorderLinked = false;
			}
		}
		this.selectTarget(target);
	}

	/** Колір, вибраний зовні — у плаваючій палітрі BrandColorNav. */
	applyExternalColor(value: string) {
		const target = this.activeColorTarget ?? this.lastTarget;
		const isTransparent = ['transparent', 'checker'].includes(value.toLowerCase());

		if (target === 'stage') {
			const theme = isTransparent ? 'checker' : findStageThemeByHex(value);
			if (theme) this.stageTheme = theme;
			this.customStageBg = theme ? null : value;
			return;
		}
		if (isTransparent) {
			if (target === 'border') {
				this.isBorderLinked = false;
				this.borderThickness = 0;
			}
			return;
		}
		const found = getOracalColorByHex(value);
		if (found && found.hex.toLowerCase() !== this.#layerHex(target).toLowerCase()) {
			this.applyOracalColor(found);
		}
	}

	/** Тема з перемикача тла: замінює й довільний колір, вибраний раніше з палітри. */
	setStageTheme(theme: string) {
		this.stageTheme = theme;
		this.customStageBg = null;
		if (this.activeColorTarget === 'stage') this.#syncToParent();
	}

	applyPreset(preset: SteleOracalPreset) {
		this.activePresetId = preset.id;
		this.#setFilms(preset.bgCode, preset.fgCode, preset.borderCode);
		this.isBorderLinked = preset.fgCode === preset.borderCode;
		this.#syncToParent();
	}

	invertColors() {
		this.activePresetId = 'custom';
		const previousBg = this.bgOracal;
		this.bgOracal = this.fgOracal;
		this.fgOracal = previousBg;
		if (!this.isBorderLinked) this.borderOracal = previousBg;
		this.#syncToParent();
	}

	applyParsed(data: SteleParsedConfig) {
		this.width = data.width;
		this.borderThickness = data.borderThickness;
		this.borderOffset = data.borderOffset;
		this.textCase = data.textCase;
		this.iconSize = data.iconSize;
		this.fontSize = data.fontSize;
		this.dividerThickness = data.dividerThickness;
		this.dividerInset = data.dividerInset;
		this.sidePadding = data.sidePadding;
		this.verticalPadding = data.verticalPadding;
		this.arrowAngle = data.arrowAngle;
		this.#setFilms(data.bgOracalCode, data.fgOracalCode, data.borderOracalCode);
		this.isBorderLinked = data.isBorderLinked;
		this.activePresetId = 'custom';
	}

	#setFilms(bgCode: string, fgCode: string, borderCode: string) {
		this.bgOracal = getOracalColorByCode(bgCode) ?? this.bgOracal;
		this.fgOracal = getOracalColorByCode(fgCode) ?? this.fgOracal;
		this.borderOracal = getOracalColorByCode(borderCode) ?? this.borderOracal;
	}
}
