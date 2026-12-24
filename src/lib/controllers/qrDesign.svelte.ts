import { getOracalColorByCode, type OracalColor } from '../data/oracal641Data';
import {
	DEFAULT_QR_CONFIG,
	serializeQrConfig,
	type PlaqueId,
	type QrBgTransform,
	type QrParsedConfig,
	type QrShowcaseConfig,
	type ReviewVariant,
	type ServiceId,
	type WebsiteVariant
} from '../data/qrShowcase';
import { foregroundFileFor, moveItem, type QrPlaque } from '../data/qrStudio';
import type { StageTheme } from '../data/stageThemes';

function mapRecord<K extends string, A, B>(source: Record<K, A>, fn: (value: A) => B) {
	return Object.fromEntries(
		Object.entries<A>(source).map(([key, value]) => [key, fn(value)])
	) as Record<K, B>;
}

function filmFor(code: string): OracalColor {
	const film = getOracalColorByCode(code) ?? getOracalColorByCode(DEFAULT_QR_CONFIG.sharedFgCode);
	if (!film) throw new Error(`Немає плівки ORACAL 641 ${code}`);
	return film;
}

/**
 * Стан студії QR-табличок. Коли колір графіки або форма підкладки спільні,
 * кожна зміна одразу копіюється в усі таблички, тож після роз'єднання вони
 * зберігають останній спільний вигляд.
 */
export class QrDesign {
	serviceOrder = $state<ServiceId[]>([]);
	reviewVariant = $state<ReviewVariant>(DEFAULT_QR_CONFIG.reviewVariant);
	websiteVariant = $state<WebsiteVariant>(DEFAULT_QR_CONFIG.websiteVariant);
	withBg = $state<boolean>(DEFAULT_QR_CONFIG.withBg);
	stageTheme = $state<StageTheme>(DEFAULT_QR_CONFIG.stageTheme);

	#syncFgColors = $state<boolean>(DEFAULT_QR_CONFIG.syncFgColors);
	#sharedFgColor = $state.raw<OracalColor>(filmFor(DEFAULT_QR_CONFIG.sharedFgCode));
	cardBgColors = $state<Record<PlaqueId, OracalColor>>(
		mapRecord(DEFAULT_QR_CONFIG.cardBgCodes, filmFor)
	);
	cardFgColors = $state<Record<ServiceId, OracalColor>>(
		mapRecord(DEFAULT_QR_CONFIG.cardFgCodes, filmFor)
	);

	#syncBgShapes = $state<boolean>(DEFAULT_QR_CONFIG.syncBgShapes);
	#sharedBgTransform = $state.raw<QrBgTransform>(DEFAULT_QR_CONFIG.sharedBgTransform);
	#cardBgTransforms = $state.raw<Record<PlaqueId, QrBgTransform>>(
		DEFAULT_QR_CONFIG.cardBgTransforms
	);

	config = $derived.by<QrShowcaseConfig>(() => ({
		serviceOrder: this.serviceOrder,
		reviewVariant: this.reviewVariant,
		websiteVariant: this.websiteVariant,
		withBg: this.withBg,
		stageTheme: this.stageTheme,
		syncFgColors: this.#syncFgColors,
		sharedFgCode: this.#sharedFgColor.code,
		cardBgCodes: mapRecord(this.cardBgColors, (film) => film.code),
		cardFgCodes: mapRecord(this.cardFgColors, (film) => film.code),
		syncBgShapes: this.#syncBgShapes,
		sharedBgTransform: this.#sharedBgTransform,
		cardBgTransforms: this.#cardBgTransforms
	}));
	token = $derived(serializeQrConfig(this.config));

	/** Окрема підкладка під плотер: завжди з фоном і без графіки. */
	template = $derived.by<QrPlaque>(() => ({
		id: 'background',
		foregroundFile: null,
		bg: this.cardBgColors.background,
		fg: this.#sharedFgColor,
		showBg: true,
		transform: this.#cardBgTransforms.background
	}));

	constructor() {
		this.reset();
	}

	servicePlaque(id: ServiceId): QrPlaque {
		return {
			id,
			foregroundFile: foregroundFileFor(id, this.reviewVariant, this.websiteVariant),
			bg: this.cardBgColors[id],
			fg: this.cardFgColors[id],
			showBg: this.withBg,
			transform: this.#cardBgTransforms[id]
		};
	}

	moveService(index: number, delta: -1 | 1) {
		this.serviceOrder = moveItem(this.serviceOrder, index, delta);
	}

	get sharedFgColor(): OracalColor {
		return this.#sharedFgColor;
	}

	set sharedFgColor(film: OracalColor) {
		this.#sharedFgColor = film;
		if (this.#syncFgColors) this.#copyFgToAll();
	}

	get syncFgColors(): boolean {
		return this.#syncFgColors;
	}

	set syncFgColors(on: boolean) {
		this.#syncFgColors = on;
		if (on) this.#copyFgToAll();
	}

	#copyFgToAll() {
		this.cardFgColors = mapRecord(this.cardFgColors, () => this.#sharedFgColor);
	}

	get sharedBgTransform(): QrBgTransform {
		return this.#sharedBgTransform;
	}

	get syncBgShapes(): boolean {
		return this.#syncBgShapes;
	}

	set syncBgShapes(on: boolean) {
		this.#syncBgShapes = on;
		if (on) this.applyShapeToAll();
	}

	setSharedTransform(change: Partial<QrBgTransform>) {
		this.#sharedBgTransform = { ...this.#sharedBgTransform, ...change };
		if (this.#syncBgShapes) this.applyShapeToAll();
	}

	setCardTransform(id: PlaqueId, change: Partial<QrBgTransform>) {
		const next = { ...this.#cardBgTransforms[id], ...change };
		if (this.#syncBgShapes) {
			this.#sharedBgTransform = next;
			this.applyShapeToAll();
		} else {
			this.#cardBgTransforms = { ...this.#cardBgTransforms, [id]: next };
		}
	}

	applyShapeToAll() {
		this.#cardBgTransforms = mapRecord(this.#cardBgTransforms, () => this.#sharedBgTransform);
	}

	applyParsed(data: QrParsedConfig) {
		this.serviceOrder = [...data.serviceOrder];
		this.reviewVariant = data.reviewVariant;
		this.websiteVariant = data.websiteVariant;
		this.withBg = data.withBg;
		this.stageTheme = data.stageTheme;

		this.#sharedFgColor = filmFor(data.sharedFgCode);
		this.cardBgColors = mapRecord(data.cardBgCodes, filmFor);
		this.cardFgColors = mapRecord(data.cardFgCodes, filmFor);
		this.syncFgColors = data.syncFgColors;

		this.#sharedBgTransform = data.sharedBgTransform;
		this.#cardBgTransforms = data.cardBgTransforms;
		this.syncBgShapes = data.syncBgShapes;
	}

	reset() {
		this.applyParsed(DEFAULT_QR_CONFIG);
	}
}
