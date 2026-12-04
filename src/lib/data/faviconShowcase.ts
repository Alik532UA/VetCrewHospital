export type PawRenderStyle = 'outline' | 'duotone-inner' | 'solid';

export type ContainerShape = 'transparent' | 'circle' | 'squircle' | 'ring' | 'square';

export type MicroBadgeId =
	'none' | 'globe' | 'cross' | 'bolt' | 'heart' | 'gamepad' | 'bag' | 'coin';

export type SiteMarkId =
	| 'paw'
	| 'medical-cross'
	| 'stethoscope'
	| 'emergency-siren'
	| 'emergency-bolt'
	| 'house'
	| 'gamepad'
	| 'tshirt'
	| 'coin';

export type FaviconMarkMode = 'paw' | 'site-icon';

export type PresetId =
	| 'brand-filled'
	| 'green-gold-icons'
	| 'transparent-colored'
	| 'light-tiles'
	| 'dark-unified'
	| 'duotone-paw'
	| 'monochrome';

export interface ProjectColors {
	bg: string;
	toes: string;
	pad: string;
	innerFill: string;
	badgeBg: string;
	badgeFg: string;
}

export interface FaviconProjectMeta {
	id: string;
	shortLabel: string;
	nameUk: string;
	nameEn: string;
	domain: string;
	tabTitleUk: string;
	tabTitleEn: string;
	roleUk: string;
	roleEn: string;
	currentIconPath: string | null;
	currentNoteUk: string;
	currentNoteEn: string;
	currentDimensions: string;
	defaultBadge: MicroBadgeId;
	defaultMark: SiteMarkId;
	isPlanned?: boolean;
}

export interface PresetDefinition {
	id: PresetId;
	nameUk: string;
	nameEn: string;
	descUk: string;
	descEn: string;
	recommendedStyle: PawRenderStyle;
	recommendedShape: ContainerShape;
	recommendedUseBadge: boolean;
	recommendedMarkMode: FaviconMarkMode;
	colors: Record<string, ProjectColors>;
}

export interface FaviconRenderConfig {
	style: PawRenderStyle;
	shape: ContainerShape;
	colors: ProjectColors;
	badge: MicroBadgeId;
	mark?: SiteMarkId;
}

/**
 * Exact 4-toe outline paths from `VetCrew-transparent.svg` (4096×4096 space).
 */
export const OUTLINE_TOE_PATHS: readonly string[] = [
	'M1212.1,1452.64c140.85-12.2,201.07,140,232.16,250.99,34.2,122.03,72.45,322.22.36,434.65-10.26,16.02-46.41,64.23-65,38.39-7.59-10.53,11.43-55.49,13.16-72.81,10.13-100.67-49.02-265.71-171.42-257.63-127.76,8.44-137.67,193.91-98.26,285.27,6.29,14.5,32.82,51.67,34.12,59.61,6.08,36.29-35.64,18.54-53.21,11.4-323.987-131.49-178.226-725.05,108.02-749.87h0.07Z',
	'M1769.99,652.559c191.12-18.139,246.83,161.943,263.87,316.3s18.47,438.213-105.67,552.893c-14.29,13.22-46.19,40.03-65.89,28.04-22.95-13.95,6.71-48.57,14-66.13,48.29-116.41,19.13-353-135.4-367.02-156.11-14.17-205.62,205.95-175.45,324.75,5.05,19.95,31.25,66.63,21.36,81.88-16.96,26.08-71.88-19.3-87.83-32.67-126.66-106.23-155.61-271.57-115.12-427.08,43.31-166.565,201.15-393.257,386.13-410.817v-0.144Z',
	'M2345.94,651.406c200.28-20.452,376.13,213.411,428.96,383.894,50.52,163.04,28.12,340.39-107.62,454.14-14.67,12.28-88.61,70.68-91.72,22.4-0.72-10.91,21.62-56.58,25.88-74.29,28.69-118.67-20.6-336.2-176.43-322.03-152.28,13.8-183.58,246.36-137.46,361.99,7.51,18.87,38.66,57.46,15.9,71.19-27.32,16.55-78.28-39.17-93.6-59.41-90.42-119.6-93.38-342.84-81.75-486.87s49.73-333.814,217.7-350.942Z',
	'M2914.4,1451.28c157.92-10.83,269.82,173.84,304.71,306.71,39.66,151.15,16.98,322.67-119.27,416.09-18.78,12.94-75.85,48.12-96.59,35.48s6.15-36.92,14.16-52.09c46.17-87.5,59.75-247.68-43.27-300.06-140.36-71.39-230.59,144.07-210.65,259.24,3.39,19.5,24.56,56.71,1.51,65.96-19.94,8.02-48.11-33.31-57.14-48.41-69.64-116.54-31.86-316.53,4.55-441.31,28.75-98.62,82.65-233.37,202.06-241.61h-0.07Z'
];

/**
 * Solid silhouette toe paths derived from the outer Bezier contours of `VetCrew-transparent.svg`.
 */
export const SOLID_TOE_PATHS: readonly string[] = [
	'M1212.1,1452.64 C1352.95,1440.44 1413.17,1592.64 1444.26,1703.63 C1478.46,1825.66 1516.71,2025.85 1444.62,2138.28 C1399.62,2277.51 1149.01,2277.51 1104.01,2202.51 C780.02,2071.02 925.78,1477.46 1212.03,1452.64 L1212.1,1452.64 Z',
	'M1769.99,652.56 C1961.11,634.42 2016.82,814.5 2033.86,968.86 C2050.9,1123.22 2052.33,1407.07 1928.19,1521.75 C1883.19,1596.75 1543.98,1596.75 1498.98,1490.6 C1372.32,1384.37 1343.37,1219.03 1383.86,1063.52 C1427.17,896.96 1585.01,670.26 1769.99,652.7 L1769.99,652.56 Z',
	'M2345.94,651.41 C2546.22,630.95 2722.07,864.82 2774.9,1035.3 C2825.42,1198.34 2803.02,1375.69 2667.28,1489.44 C2622.28,1564.44 2254.85,1564.44 2209.85,1489.29 C2119.43,1369.69 2116.47,1146.45 2128.1,1002.42 C2139.73,858.39 2177.83,668.61 2345.8,651.48 Z',
	'M2914.4,1451.28 C3072.32,1440.45 3184.22,1625.12 3219.11,1757.99 C3258.77,1909.14 3236.09,2080.66 3099.84,2174.08 C3054.84,2249.08 2752.86,2249.08 2707.86,2134.2 C2638.22,2017.66 2676,1817.67 2712.41,1692.89 C2741.16,1594.27 2795.06,1459.52 2914.47,1451.28 L2914.4,1451.28 Z'
];

/**
 * Outer silhouette path of the paw pad from `Image-Trace.svg` (1135.238×927.15 space).
 */
export const SOLID_PAD_PATH =
	'M806.83 350.099 C821.534 348.736 836.09 346.307 850.874 345.633 C899.233 343.43 949.647 351.938 992.549 375.196 C1021.291 390.779 1047.299 410.759 1068.756 435.498 C1127.401 503.116 1150.208 599.315 1125.208 685.654 C1116.555 715.534 1102.623 743.491 1084.622 768.787 C1079.508 775.974 1074.309 783.148 1068.516 789.81 C1037.859 825.072 999.244 853.887 958.31 876.147 C939.891 886.163 921.224 895.919 901.592 903.38 C855.503 920.897 809.211 927.261 760.299 920.319 C746.338 918.337 732.3 915.533 718.894 911.081 C702.187 905.531 685.912 898.945 670.317 890.746 C657.785 884.158 645.848 876.497 633.89 868.938 C615.754 857.473 592.182 840.949 571.452 835.752 C564.28 833.953 556.749 833.556 549.376 833.576 C537.734 833.609 526.03 835.711 515.287 840.274 C508.747 843.051 502.79 846.916 496.842 850.753 C485.563 858.028 474.796 866.022 463.799 873.705 C439.749 890.507 414.25 904.271 386.456 913.835 C357.573 923.774 327.165 927.669 296.709 927.094 C187.289 925.029 86.655 860.626 34.971 764.85 C16.753 731.091 6.509 693.633 2.069 655.691 C-8.751 563.245 22.929 464.059 95.782 403.556 C111.337 390.638 128.82 379.994 146.828 370.898 C178.427 354.938 212.457 347.155 247.595 344.257 C255.31 343.621 263.039 342.917 270.73 342.047 C284.276 340.517 299.428 338.844 308.561 327.481 C321.326 311.602 316.078 289.362 314.183 270.938 C311.768 247.461 312.76 223.967 317.36 200.808 C333.847 117.815 393.701 51.014 471.522 19.628 C489.659 12.313 508.584 7.576 527.761 3.967 C542.39 1.214 557.403 0.139 572.271 0.01 C689.866 -1.013 796.078 76.937 824.022 192.347 C830.539 219.259 831.601 246.794 828.709 274.267 C825.952 300.468 819.127 326.715 806.83 350.099 Z';

/**
 * Full outline path (outer + inner cutout) of the paw pad from `Image-Trace.svg`.
 */
export const OUTLINE_PAD_PATH =
	SOLID_PAD_PATH +
	' M91.382 631.778 C90.903 703.302 120.675 767.305 174.92 813.694 C192.682 828.883 212.069 841.614 233.668 850.675 C257.174 860.537 282.097 865.513 307.449 867.098 C329.323 868.467 351.139 866.478 372.384 861.126 C394.914 855.45 416.553 845.422 436.331 833.35 C448.483 825.933 459.7 817.049 471.776 809.495 C498.148 793 528.15 783.05 559.448 783.954 C602.936 785.21 640.385 810.357 675.286 833.832 C685.086 840.424 694.707 847.394 704.981 853.241 C718.034 860.67 732.196 866.477 746.602 870.697 C888.232 912.193 1031.499 795.8 1033.97 651.46 C1034.454 623.186 1029.297 594.443 1019.799 567.867 C993.008 492.904 934.417 436.052 856.72 416.057 C840.325 411.838 823.386 410.215 806.504 409.676 C801.84 409.527 796.915 408.949 792.265 409.428 C789.526 409.71 786.86 410.406 784.137 410.751 C779.51 411.336 774.849 411.591 770.218 412.147 C764.216 412.868 757.819 414.063 751.84 412.584 C747.987 411.631 744.459 409.287 741.494 406.724 C732.422 398.886 734.487 387.037 737.61 376.811 C740.019 368.921 743.733 361.528 746.011 353.557 C747.341 348.903 748.003 344.109 748.817 339.349 C751.172 325.579 752.422 311.534 752.225 297.555 C751.17 222.734 706.842 149.08 638.324 117.377 C586.898 93.581 523.726 95.263 473.938 122.744 C447.526 137.324 425.191 158.508 407.957 183.134 C397.587 197.951 388.684 213.83 382.684 230.93 C378.02 244.224 374.428 257.888 372.865 271.906 C371.552 283.692 372.023 295.543 371.09 307.343 C369.238 330.758 360.626 353.886 343.904 370.77 C322.802 392.078 291.681 398.298 264.138 407.178 C249.589 411.868 235.433 417.337 221.623 423.895 C142.446 461.498 91.966 544.722 91.382 631.778 Z';

/**
 * Transform placing `Image-Trace.svg` (1135.238×927.15) cleanly beneath the 4 toes in 4096×4096 space.
 */
export const PAD_IN_PAW_TRANSFORM = 'translate(1152, 1730) scale(1.6)';

/**
 * Root transforms mapping the 4096-space paw into 512×512 viewBox.
 * Transparent uses larger scale (90% fill) for 16px legibility; containers leave PWA safe-zone margin.
 */
export const PAW_CONTAINER_TRANSFORMS: Record<'framed' | 'transparent', string> = {
	framed: 'translate(-22.4, -9.0) scale(0.13785)',
	transparent: 'translate(-106.9, -89.4) scale(0.17968)'
};

export const FAVICON_PROJECTS: readonly FaviconProjectMeta[] = [
	{
		id: 'vet-crew',
		shortLabel: 'Vet Crew',
		nameUk: 'Vet Crew (Головний портал)',
		nameEn: 'Vet Crew (Main Portal)',
		domain: 'vet-crew.org',
		tabTitleUk: 'Vet Crew — Портал',
		tabTitleEn: 'Vet Crew — Portal',
		roleUk: 'Головний хаб організації',
		roleEn: 'Main organization hub',
		currentIconPath: '/brand/favicons/current/vet-crew-main.svg',
		currentNoteUk:
			'Зелене коло #598F3A з лапою #FFB327 і написом «VET CREW». На 16px текст не читається.',
		currentNoteEn:
			'Green circle #598F3A with #FFB327 paw and «VET CREW» text. Text is unreadable at 16px.',
		currentDimensions: '970.62×970.62 (7.8 KB)',
		defaultBadge: 'globe',
		defaultMark: 'paw'
	},
	{
		id: 'vet-crew-hospital',
		shortLabel: 'Hospital',
		nameUk: 'Vet Crew Hospital',
		nameEn: 'Vet Crew Hospital',
		domain: 'vet-crew-hospital.org',
		tabTitleUk: 'Hospital — Клініка',
		tabTitleEn: 'Hospital — Clinic',
		roleUk: 'Ветеринарний госпіталь',
		roleEn: 'Veterinary hospital',
		currentIconPath: '/brand/favicons/current/vet-crew-hospital.svg',
		currentNoteUk:
			'Смарагдове коло #13371B із двома текстами «VET CREW» + «HOSPITAL». Вага файлу 25 КБ через пензлевий шрифт.',
		currentNoteEn:
			'Emerald circle #13371B with both «VET CREW» and «HOSPITAL» texts. Heavy 25 KB due to brush font trace.',
		currentDimensions: '970.62×970.62 (25.1 KB)',
		defaultBadge: 'cross',
		defaultMark: 'stethoscope'
	},
	{
		id: 'vet-crew-emergency',
		shortLabel: 'Emergency',
		nameUk: 'Vet Crew Emergency',
		nameEn: 'Vet Crew Emergency',
		domain: 'vet-crew-emergency.org',
		tabTitleUk: 'Emergency — 112',
		tabTitleEn: 'Emergency — 112',
		roleUk: 'Екстрена допомога та порятунок',
		roleEn: 'Emergency rescue & hotline',
		currentIconPath: '/brand/favicons/current/vet-crew-emergency.svg',
		currentNoteUk:
			'Спрощена геометрична лапа у темно-червоному квадраті #66100A. Гарний контраст, але інша форма лапи.',
		currentNoteEn:
			'Simplified geometric paw on dark crimson square #66100A. High contrast, but different paw shape.',
		currentDimensions: '32×32 (2.3 KB)',
		defaultBadge: 'bolt',
		defaultMark: 'emergency-bolt'
	},
	{
		id: 'adopt-an-animal',
		shortLabel: 'Adopt an Animal',
		nameUk: 'Adopt an Animal',
		nameEn: 'Adopt an Animal',
		domain: 'adoptananimal.in.ua',
		tabTitleUk: 'Adopt an Animal',
		tabTitleEn: 'Adopt an Animal',
		roleUk: 'Каталог тварин для адопції',
		roleEn: 'Animal adoption catalog',
		currentIconPath: '/brand/favicons/current/adopt-an-animal.svg',
		currentNoteUk:
			'Така сама спрощена лапа, що й у Emergency, на зеленому квадраті #3F6B28. Нагадує інший бренд.',
		currentNoteEn:
			'Same simplified paw as Emergency on green #3F6B28 tile. Feels detached from the core Vet Crew emblem.',
		currentDimensions: '32×32 (0.6 KB)',
		defaultBadge: 'heart',
		defaultMark: 'house'
	},
	{
		id: 'vet-crew-games',
		shortLabel: 'Games',
		nameUk: 'Vet Crew Games',
		nameEn: 'Vet Crew Games',
		domain: 'alik532ua.github.io/VetCrewGames/',
		tabTitleUk: 'Games — Ігри',
		tabTitleEn: 'Games — Quizzes',
		roleUk: 'Освітні ігри та вікторини',
		roleEn: 'Educational animal games',
		currentIconPath: '/brand/favicons/current/vet-crew-games.svg',
		currentNoteUk:
			'Мультяшний ведмедик (#795548). Повністю вибивається візуально, хоча PWA-іконки підключені зразково.',
		currentNoteEn:
			'Cartoon bear mascot (#795548). Completely off-brand visually, though PWA PNG icons are properly configured.',
		currentDimensions: '200×200 (0.9 KB)',
		defaultBadge: 'gamepad',
		defaultMark: 'gamepad'
	},
	{
		id: 'vet-crew-store',
		shortLabel: 'Store',
		nameUk: 'Vet Crew Store',
		nameEn: 'Vet Crew Store',
		domain: 'vet-crew-store.org',
		tabTitleUk: 'Store — Магазин',
		tabTitleEn: 'Store — Shop',
		roleUk: 'Зоотовари та благодійний мерч (заплановано)',
		roleEn: 'Pet supplies & charity merch (planned)',
		currentIconPath: null,
		currentNoteUk:
			'Сайт у планах (у брендбуці є лого суббренду VET CREW SHOP). Включаємо у колекцію заздалегідь.',
		currentNoteEn:
			'Upcoming site (VET CREW SHOP sub-brand exists in BrandBook). Added now for full ecosystem consistency.',
		currentDimensions: '—',
		defaultBadge: 'bag',
		defaultMark: 'tshirt',
		isPlanned: true
	},
	{
		id: 'vet-crew-donation',
		shortLabel: 'Donation',
		nameUk: 'Vet Crew Donation',
		nameEn: 'Vet Crew Donation',
		domain: 'vet-crew-donation.org',
		tabTitleUk: 'Donation — Донати',
		tabTitleEn: 'Donation — Support',
		roleUk: 'Платформа зборів та донатів (згадана в VetCrewMain)',
		roleEn: 'Donations & fundraising platform (linked from VetCrewMain)',
		currentIconPath: null,
		currentNoteUk:
			'Домен використовується на головному порталі vet-crew.org. Окремий локальний репозиторій відсутній.',
		currentNoteEn:
			'Domain is linked from vet-crew.org. Separate local repository is not present in this workspace.',
		currentDimensions: '—',
		defaultBadge: 'coin',
		defaultMark: 'coin',
		isPlanned: true
	}
];

const GREEN_GOLD_SITE_PALETTE: ProjectColors = {
	bg: '#598F3A',
	toes: '#FFB327',
	pad: '#FFB327',
	innerFill: '#FFFFFF',
	badgeBg: '#13371B',
	badgeFg: '#FFB327'
};

export const FAVICON_PRESETS: readonly PresetDefinition[] = [
	{
		id: 'brand-filled',
		nameUk: 'Фірмові плитки (Контраст)',
		nameEn: 'Brand Tiles (High Contrast)',
		descUk:
			'Рекомендований баланс: кожен сайт має виразний контрастний фон і чітку лапу, щоб не плутати 4 зелені вкладки.',
		descEn:
			'Recommended balance: distinct high-contrast tile backgrounds so green-family tabs never blend together.',
		recommendedStyle: 'solid',
		recommendedShape: 'squircle',
		recommendedUseBadge: false,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#598F3A',
				toes: '#FFB327',
				pad: '#FFB327',
				innerFill: '#FFFFFF',
				badgeBg: '#13371B',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-hospital': {
				bg: '#13371B',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#FFB327',
				badgeBg: '#FFB327',
				badgeFg: '#13371B'
			},
			'vet-crew-emergency': {
				bg: '#8B110B',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#FFB327',
				badgeBg: '#FFFFFF',
				badgeFg: '#8B110B'
			},
			'adopt-an-animal': {
				bg: '#0E7C66',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#A7F3D0',
				badgeBg: '#FFF1F2',
				badgeFg: '#E11D48'
			},
			'vet-crew-games': {
				bg: '#5B3CC4',
				toes: '#FFD166',
				pad: '#FFD166',
				innerFill: '#FFFFFF',
				badgeBg: '#FFD166',
				badgeFg: '#2E1065'
			},
			'vet-crew-store': {
				bg: '#E89B0C',
				toes: '#13371B',
				pad: '#13371B',
				innerFill: '#FFFFFF',
				badgeBg: '#13371B',
				badgeFg: '#FFB327'
			},
			'vet-crew-donation': {
				bg: '#BE185D',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#FDE68A',
				badgeBg: '#FEF3C7',
				badgeFg: '#9D174D'
			}
		}
	},
	{
		id: 'green-gold-icons',
		nameUk: 'Зелений фон + Жовті іконки',
		nameEn: 'Green Tile + Gold Site Icons',
		descUk:
			'Спільний зелений фон Vet Crew (#598F3A) і яскраві жовті іконки (#FFB327) під роль кожного сайту: лапка, медхрест, маячок 112, дім, геймпад, футболка, монета.',
		descEn:
			'Unified Vet Crew green background (#598F3A) with distinct gold (#FFB327) symbols per site: paw, medical cross, 112 siren, house, gamepad, t-shirt, and coin.',
		recommendedStyle: 'solid',
		recommendedShape: 'circle',
		recommendedUseBadge: false,
		recommendedMarkMode: 'site-icon',
		colors: Object.fromEntries(
			FAVICON_PROJECTS.map((proj) => [proj.id, { ...GREEN_GOLD_SITE_PALETTE }])
		)
	},
	{
		id: 'transparent-colored',
		nameUk: 'Прозорі (Ідея автора)',
		nameEn: 'Transparent (Author Concept)',
		descUk:
			'Лапа без фонового контейнера. Кожен сайт має свій колір контуру. Дозволяє перевірити видимість на темних і світлих вкладках.',
		descEn:
			'Transparent background without tile. Each site uses its own colored paw — test visibility on light & dark tabs.',
		recommendedStyle: 'outline',
		recommendedShape: 'transparent',
		recommendedUseBadge: false,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#FFFFFF',
				toes: '#598F3A',
				pad: '#598F3A',
				innerFill: '#FFB327',
				badgeBg: '#598F3A',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-hospital': {
				bg: '#FFFFFF',
				toes: '#13371B',
				pad: '#13371B',
				innerFill: '#93C84A',
				badgeBg: '#13371B',
				badgeFg: '#FFB327'
			},
			'vet-crew-emergency': {
				bg: '#FFFFFF',
				toes: '#C81E1E',
				pad: '#C81E1E',
				innerFill: '#FEE2E2',
				badgeBg: '#C81E1E',
				badgeFg: '#FFFFFF'
			},
			'adopt-an-animal': {
				bg: '#FFFFFF',
				toes: '#0D9488',
				pad: '#0D9488',
				innerFill: '#CCFBF1',
				badgeBg: '#0D9488',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-games': {
				bg: '#FFFFFF',
				toes: '#7C3AED',
				pad: '#7C3AED',
				innerFill: '#EDE9FE',
				badgeBg: '#7C3AED',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-store': {
				bg: '#FFFFFF',
				toes: '#E58E00',
				pad: '#E58E00',
				innerFill: '#FEF3C7',
				badgeBg: '#E58E00',
				badgeFg: '#13371B'
			},
			'vet-crew-donation': {
				bg: '#FFFFFF',
				toes: '#DB2777',
				pad: '#DB2777',
				innerFill: '#FCE7F3',
				badgeBg: '#DB2777',
				badgeFg: '#FFFFFF'
			}
		}
	},
	{
		id: 'light-tiles',
		nameUk: 'Світлі плитки + Акцент',
		nameEn: 'Light Tiles + Accent',
		descUk:
			'Світлий фон гарантує видимість на темній темі браузера, а насичений знак передає колір сервісу.',
		descEn:
			'Clean light badge guarantees crisp contrast on dark browser bars while keeping service color accents.',
		recommendedStyle: 'solid',
		recommendedShape: 'circle',
		recommendedUseBadge: false,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#F3F8F1',
				toes: '#598F3A',
				pad: '#598F3A',
				innerFill: '#FFB327',
				badgeBg: '#13371B',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-hospital': {
				bg: '#ECFDF5',
				toes: '#13371B',
				pad: '#13371B',
				innerFill: '#598F3A',
				badgeBg: '#598F3A',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-emergency': {
				bg: '#FEF2F2',
				toes: '#991B1B',
				pad: '#991B1B',
				innerFill: '#FCA5A5',
				badgeBg: '#DC2626',
				badgeFg: '#FFFFFF'
			},
			'adopt-an-animal': {
				bg: '#F0FDFA',
				toes: '#0F766E',
				pad: '#0F766E',
				innerFill: '#5EEAD4',
				badgeBg: '#0F766E',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-games': {
				bg: '#F5F3FF',
				toes: '#6D28D9',
				pad: '#6D28D9',
				innerFill: '#DDD6FE',
				badgeBg: '#6D28D9',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-store': {
				bg: '#FFFBEB',
				toes: '#B45309',
				pad: '#B45309',
				innerFill: '#FDE68A',
				badgeBg: '#13371B',
				badgeFg: '#FFB327'
			},
			'vet-crew-donation': {
				bg: '#FDF2F8',
				toes: '#BE185D',
				pad: '#BE185D',
				innerFill: '#FBCFE8',
				badgeBg: '#BE185D',
				badgeFg: '#FFFFFF'
			}
		}
	},
	{
		id: 'dark-unified',
		nameUk: 'Темна преміум-серія',
		nameEn: 'Dark Unified Series',
		descUk:
			'Єдиний глибокий темний фон (#101E14 / #18181B) для всіх сайтів, але неоново-чисті різні кольори самої лапи.',
		descEn: 'Unified dark obsidian container across every site with vivid distinct paw colors.',
		recommendedStyle: 'duotone-inner',
		recommendedShape: 'circle',
		recommendedUseBadge: true,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#101E14',
				toes: '#93C84A',
				pad: '#93C84A',
				innerFill: '#1B3A24',
				badgeBg: '#93C84A',
				badgeFg: '#101E14'
			},
			'vet-crew-hospital': {
				bg: '#101E14',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#598F3A',
				badgeBg: '#FFB327',
				badgeFg: '#101E14'
			},
			'vet-crew-emergency': {
				bg: '#1A1111',
				toes: '#FF5A5F',
				pad: '#FF5A5F',
				innerFill: '#66100A',
				badgeBg: '#FF5A5F',
				badgeFg: '#FFFFFF'
			},
			'adopt-an-animal': {
				bg: '#0E1B1A',
				toes: '#2DD4BF',
				pad: '#2DD4BF',
				innerFill: '#134E4A',
				badgeBg: '#2DD4BF',
				badgeFg: '#0E1B1A'
			},
			'vet-crew-games': {
				bg: '#171226',
				toes: '#A78BFA',
				pad: '#A78BFA',
				innerFill: '#4C1D95',
				badgeBg: '#FFD166',
				badgeFg: '#171226'
			},
			'vet-crew-store': {
				bg: '#1D180E',
				toes: '#FFB327',
				pad: '#FFB327',
				innerFill: '#78350F',
				badgeBg: '#FFB327',
				badgeFg: '#1D180E'
			},
			'vet-crew-donation': {
				bg: '#1F111A',
				toes: '#F472B6',
				pad: '#F472B6',
				innerFill: '#831843',
				badgeBg: '#F472B6',
				badgeFg: '#1F111A'
			}
		}
	},
	{
		id: 'duotone-paw',
		nameUk: 'Двоколірна лапа (Пальці + Подушка)',
		nameEn: 'Two-Tone Paw (Toes + Pad)',
		descUk:
			'Пальці та подушка пофарбовані у два різні контрастні кольори — додає глибину та запам’ятовуваність.',
		descEn: 'Toes and central pad use two distinct brand colors for stronger visual hierarchy.',
		recommendedStyle: 'solid',
		recommendedShape: 'squircle',
		recommendedUseBadge: false,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#13371B',
				toes: '#FFB327',
				pad: '#93C84A',
				innerFill: '#FFFFFF',
				badgeBg: '#FFB327',
				badgeFg: '#13371B'
			},
			'vet-crew-hospital': {
				bg: '#13371B',
				toes: '#FFFFFF',
				pad: '#FFB327',
				innerFill: '#598F3A',
				badgeBg: '#598F3A',
				badgeFg: '#FFFFFF'
			},
			'vet-crew-emergency': {
				bg: '#66100A',
				toes: '#FFFFFF',
				pad: '#FFB327',
				innerFill: '#991B1B',
				badgeBg: '#FFFFFF',
				badgeFg: '#66100A'
			},
			'adopt-an-animal': {
				bg: '#1E4620',
				toes: '#FFFFFF',
				pad: '#6EE7B7',
				innerFill: '#065F46',
				badgeBg: '#6EE7B7',
				badgeFg: '#13371B'
			},
			'vet-crew-games': {
				bg: '#3B1D82',
				toes: '#FFD166',
				pad: '#67E8F9',
				innerFill: '#1E1B4B',
				badgeBg: '#FFD166',
				badgeFg: '#3B1D82'
			},
			'vet-crew-store': {
				bg: '#262626',
				toes: '#FFB327',
				pad: '#E5E5E5',
				innerFill: '#598F3A',
				badgeBg: '#FFB327',
				badgeFg: '#13371B'
			},
			'vet-crew-donation': {
				bg: '#701A3E',
				toes: '#FDE68A',
				pad: '#F9A8D4',
				innerFill: '#500724',
				badgeBg: '#FDE68A',
				badgeFg: '#701A3E'
			}
		}
	},
	{
		id: 'monochrome',
		nameUk: 'Монохром (Тест без кольору)',
		nameEn: 'Monochrome (Colorblind Test)',
		descUk:
			'Перевірка того, чи можна розрізнити сайти без кольору — наочно демонструє роль мікро-бейджів.',
		descEn:
			'Tests whether tabs remain distinguishable without color — highlights the value of sub-brand badges.',
		recommendedStyle: 'solid',
		recommendedShape: 'squircle',
		recommendedUseBadge: true,
		recommendedMarkMode: 'paw',
		colors: {
			'vet-crew': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'vet-crew-hospital': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'vet-crew-emergency': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'adopt-an-animal': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'vet-crew-games': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'vet-crew-store': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			},
			'vet-crew-donation': {
				bg: '#1F2937',
				toes: '#F9FAFB',
				pad: '#F9FAFB',
				innerFill: '#4B5563',
				badgeBg: '#F9FAFB',
				badgeFg: '#111827'
			}
		}
	}
];

export const MARK_MODE_CHOICES: readonly {
	id: FaviconMarkMode;
	labelUk: string;
	labelEn: string;
}[] = [
	{ id: 'paw', labelUk: 'Єдина лапа Vet Crew', labelEn: 'Unified Vet Crew Paw' },
	{ id: 'site-icon', labelUk: 'Індивідуальні іконки сайтів', labelEn: 'Per-Site Individual Icons' }
];

export const SITE_MARK_OPTIONS: readonly { id: SiteMarkId; labelUk: string; labelEn: string }[] = [
	{ id: 'paw', labelUk: 'Лапка (Vet Crew)', labelEn: 'Paw (Vet Crew)' },
	{
		id: 'medical-cross',
		labelUk: 'Медичний хрест (Hospital)',
		labelEn: 'Medical Cross (Hospital)'
	},
	{ id: 'stethoscope', labelUk: 'Стетоскоп (Hospital alt)', labelEn: 'Stethoscope (Hospital alt)' },
	{ id: 'emergency-siren', labelUk: 'Маячок 112 (Emergency)', labelEn: 'Siren Beacon (Emergency)' },
	{
		id: 'emergency-bolt',
		labelUk: 'Блискавка 112 (Emergency alt)',
		labelEn: 'Bolt (Emergency alt)'
	},
	{ id: 'house', labelUk: 'Дім (Adopt an Animal)', labelEn: 'House (Adopt an Animal)' },
	{ id: 'gamepad', labelUk: 'Геймпад (Games)', labelEn: 'Gamepad (Games)' },
	{ id: 'tshirt', labelUk: 'Футболка (Store)', labelEn: 'T-Shirt (Store)' },
	{ id: 'coin', labelUk: 'Монета (Donation)', labelEn: 'Coin (Donation)' }
];

export const BADGE_OPTIONS: readonly { id: MicroBadgeId; labelUk: string; labelEn: string }[] = [
	{ id: 'none', labelUk: 'Без бейджа', labelEn: 'None' },
	{ id: 'globe', labelUk: 'Портал (Сітка)', labelEn: 'Portal (Globe)' },
	{ id: 'cross', labelUk: 'Госпіталь (Хрест)', labelEn: 'Hospital (Cross)' },
	{ id: 'bolt', labelUk: '112 (Блискавка)', labelEn: 'Emergency (Bolt)' },
	{ id: 'heart', labelUk: 'Адопція (Серце)', labelEn: 'Adopt (Heart)' },
	{ id: 'gamepad', labelUk: 'Ігри (Зірка)', labelEn: 'Games (Star)' },
	{ id: 'bag', labelUk: 'Магазин (Сумка)', labelEn: 'Store (Bag)' },
	{ id: 'coin', labelUk: 'Донати (Монета+)', labelEn: 'Donate (Coin+)' }
];

export const PAW_STYLE_CHOICES: readonly {
	id: PawRenderStyle;
	labelUk: string;
	labelEn: string;
}[] = [
	{ id: 'outline', labelUk: 'Контурна (авторська)', labelEn: 'Outline (Author)' },
	{
		id: 'duotone-inner',
		labelUk: 'Двошарова (контур + заливка)',
		labelEn: 'Duotone (Outline + Fill)'
	},
	{ id: 'solid', labelUk: 'Суцільна (чітка 16px)', labelEn: 'Solid (Crisp 16px)' }
];

export const CONTAINER_SHAPE_CHOICES: readonly {
	id: ContainerShape;
	labelUk: string;
	labelEn: string;
}[] = [
	{ id: 'transparent', labelUk: 'Без фону', labelEn: 'Transparent' },
	{ id: 'squircle', labelUk: 'М’який квадрат', labelEn: 'Squircle' },
	{ id: 'circle', labelUk: 'Коло', labelEn: 'Circle' },
	{ id: 'ring', labelUk: 'Кільце-рамка', labelEn: 'Ring Frame' },
	{ id: 'square', labelUk: 'Квадрат', labelEn: 'Square' }
];

export interface ShowcaseVariantTemplate {
	id: string;
	labelUk: string;
	labelEn: string;
	style: PawRenderStyle;
	shape: ContainerShape;
	useDefaultBadge: boolean;
	colors: ProjectColors;
}

/**
 * Generates 16 curated visual variations for any selected project so the client can compare
 * transparent, framed, outline, duotone, solid, light, dark, and badge-assisted looks at once.
 */
export function buildClientShowcaseVariants(projectId: string): ShowcaseVariantTemplate[] {
	const brandPreset = FAVICON_PRESETS[0]!;
	const transparentPreset = FAVICON_PRESETS[1]!;
	const lightPreset = FAVICON_PRESETS[2]!;
	const darkPreset = FAVICON_PRESETS[3]!;
	const duotonePreset = FAVICON_PRESETS[4]!;

	const brand = brandPreset.colors[projectId] ?? brandPreset.colors['vet-crew']!;
	const trans = transparentPreset.colors[projectId] ?? transparentPreset.colors['vet-crew']!;
	const light = lightPreset.colors[projectId] ?? lightPreset.colors['vet-crew']!;
	const dark = darkPreset.colors[projectId] ?? darkPreset.colors['vet-crew']!;
	const duo = duotonePreset.colors[projectId] ?? duotonePreset.colors['vet-crew']!;

	return [
		{
			id: 'author-transparent-outline',
			labelUk: '1. Прозора контурна (авторська)',
			labelEn: '1. Transparent Outline (Author)',
			style: 'outline',
			shape: 'transparent',
			useDefaultBadge: false,
			colors: trans
		},
		{
			id: 'author-transparent-solid',
			labelUk: '2. Прозора суцільна (чітка на 16px)',
			labelEn: '2. Transparent Solid (Crisp 16px)',
			style: 'solid',
			shape: 'transparent',
			useDefaultBadge: false,
			colors: trans
		},
		{
			id: 'transparent-duotone',
			labelUk: '3. Прозора двошарова (контур + заливка)',
			labelEn: '3. Transparent Duotone Fill',
			style: 'duotone-inner',
			shape: 'transparent',
			useDefaultBadge: false,
			colors: { ...trans, innerFill: brand.bg === '#FFFFFF' ? '#FFB327' : brand.bg }
		},
		{
			id: 'transparent-gold-black',
			labelUk: '4. Прозора (Золото #FFB327)',
			labelEn: '4. Transparent (Brand Gold)',
			style: 'solid',
			shape: 'transparent',
			useDefaultBadge: false,
			colors: { ...trans, toes: '#FFB327', pad: '#FFB327' }
		},
		{
			id: 'squircle-brand-solid',
			labelUk: '5. Заокруглений квадрат (Фірмовий)',
			labelEn: '5. Brand Squircle (Solid)',
			style: 'solid',
			shape: 'squircle',
			useDefaultBadge: false,
			colors: brand
		},
		{
			id: 'squircle-brand-outline',
			labelUk: '6. Заокруглений квадрат (Контурна)',
			labelEn: '6. Brand Squircle (Outline)',
			style: 'outline',
			shape: 'squircle',
			useDefaultBadge: false,
			colors: brand
		},
		{
			id: 'squircle-brand-badge',
			labelUk: '7. Квадрат + Мікро-бейдж суббренду',
			labelEn: '7. Squircle + Sub-brand Badge',
			style: 'solid',
			shape: 'squircle',
			useDefaultBadge: true,
			colors: brand
		},
		{
			id: 'circle-brand-solid',
			labelUk: '8. Коло (Суцільна лапа)',
			labelEn: '8. Circle (Solid Paw)',
			style: 'solid',
			shape: 'circle',
			useDefaultBadge: false,
			colors: brand
		},
		{
			id: 'circle-brand-outline',
			labelUk: '9. Коло (Авторська контурна)',
			labelEn: '9. Circle (Outline Paw)',
			style: 'outline',
			shape: 'circle',
			useDefaultBadge: false,
			colors: brand
		},
		{
			id: 'circle-brand-duotone',
			labelUk: '10. Коло (Двоколірна лапа)',
			labelEn: '10. Circle (Two-Tone Paw)',
			style: 'solid',
			shape: 'circle',
			useDefaultBadge: false,
			colors: duo
		},
		{
			id: 'light-circle-solid',
			labelUk: '11. Світле коло + Кольорова лапа',
			labelEn: '11. Light Circle + Colored Paw',
			style: 'solid',
			shape: 'circle',
			useDefaultBadge: false,
			colors: light
		},
		{
			id: 'light-squircle-outline',
			labelUk: '12. Світла плитка + Контурна лапа',
			labelEn: '12. Light Tile + Outline Paw',
			style: 'outline',
			shape: 'squircle',
			useDefaultBadge: false,
			colors: light
		},
		{
			id: 'ring-accent',
			labelUk: '13. Прозоре кільце-рамка + Бейдж',
			labelEn: '13. Framed Ring + Badge',
			style: 'solid',
			shape: 'ring',
			useDefaultBadge: true,
			colors: trans
		},
		{
			id: 'dark-obsidian-duotone',
			labelUk: '14. Темний преміум (Двошарова)',
			labelEn: '14. Dark Obsidian (Duotone)',
			style: 'duotone-inner',
			shape: 'circle',
			useDefaultBadge: false,
			colors: dark
		},
		{
			id: 'dark-obsidian-badge',
			labelUk: '15. Темний преміум + Мікро-бейдж',
			labelEn: '15. Dark Obsidian + Badge',
			style: 'solid',
			shape: 'squircle',
			useDefaultBadge: true,
			colors: dark
		},
		{
			id: 'square-full-tile',
			labelUk: '16. Повний квадрат (PWA Tile)',
			labelEn: '16. Full Square (PWA Tile)',
			style: 'solid',
			shape: 'square',
			useDefaultBadge: false,
			colors: duo
		}
	];
}

export type SvgPrimitive =
	| {
			tag: 'circle';
			cx: number;
			cy: number;
			r: number;
			fill: string;
			stroke?: string;
			strokeWidth?: number;
	  }
	| {
			tag: 'rect';
			x: number;
			y: number;
			width: number;
			height: number;
			rx?: number;
			fill: string;
	  }
	| {
			tag: 'path';
			d: string;
			fill: string;
			stroke?: string;
			strokeWidth?: number;
			strokeLinecap?: 'round';
			strokeLinejoin?: 'round';
	  }
	| {
			tag: 'ellipse';
			cx: number;
			cy: number;
			rx: number;
			ry: number;
			fill: string;
			stroke: string;
			strokeWidth: number;
	  }
	| {
			tag: 'line';
			x1: number;
			y1: number;
			x2: number;
			y2: number;
			stroke: string;
			strokeWidth: number;
	  };

export interface FaviconSvgLayer {
	toesFill: string;
	padFill: string;
	fillRule?: 'evenodd';
	toes: readonly string[];
	pad: string;
}

export interface FaviconSvgModel {
	container: SvgPrimitive | null;
	pawTransform: string;
	pawLayers: readonly FaviconSvgLayer[];
	siteMarkPrimitives: readonly SvgPrimitive[];
	badgeCircle: {
		cx: number;
		cy: number;
		r: number;
		fill: string;
		stroke?: string;
		strokeWidth?: number;
	} | null;
	badgeGlyphs: readonly SvgPrimitive[];
}

/**
 * Escapes characters unsafe inside XML attribute values.
 */
export function escapeXmlAttr(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

/**
 * Escapes characters unsafe inside XML text nodes.
 */
export function escapeXmlText(value: string): string {
	return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Returns the structured primitives for a corner micro-badge centered at (440, 440) in 512×512 space.
 */
export function getBadgeGlyphPrimitives(badge: MicroBadgeId, fg: string): SvgPrimitive[] {
	switch (badge) {
		case 'cross':
			return [
				{ tag: 'rect', x: 427, y: 404, width: 26, height: 72, rx: 6, fill: fg },
				{ tag: 'rect', x: 404, y: 427, width: 72, height: 26, rx: 6, fill: fg }
			];
		case 'bolt':
			return [
				{
					tag: 'path',
					d: 'M447 400 L414 446 L438 446 L431 480 L466 432 L441 432 Z',
					fill: fg
				}
			];
		case 'heart':
			return [
				{
					tag: 'path',
					d: 'M440 473 C440 473 404 449 404 426 C404 413 414 405 425 405 C432 405 437 409 440 414 C443 409 448 405 455 405 C466 405 476 413 476 426 C476 449 440 473 440 473 Z',
					fill: fg
				}
			];
		case 'gamepad':
			return [
				{
					tag: 'path',
					d: 'M440 402 L450 426 L476 429 L456 446 L462 472 L440 458 L418 472 L424 446 L404 429 L430 426 Z',
					fill: fg
				}
			];
		case 'bag':
			return [
				{ tag: 'path', d: 'M415 426 H465 L470 474 H410 Z', fill: fg },
				{
					tag: 'path',
					d: 'M427 426 V417 A13 13 0 0 1 453 417 V426',
					fill: 'none',
					stroke: fg,
					strokeWidth: 7,
					strokeLinecap: 'round'
				}
			];
		case 'coin':
			return [
				{ tag: 'circle', cx: 440, cy: 440, r: 30, fill: 'none', stroke: fg, strokeWidth: 7 },
				{ tag: 'rect', x: 435, y: 422, width: 10, height: 36, rx: 3, fill: fg },
				{ tag: 'rect', x: 422, y: 435, width: 36, height: 10, rx: 3, fill: fg }
			];
		case 'globe':
			return [
				{ tag: 'circle', cx: 440, cy: 440, r: 30, fill: 'none', stroke: fg, strokeWidth: 6.5 },
				{
					tag: 'ellipse',
					cx: 440,
					cy: 440,
					rx: 14,
					ry: 30,
					fill: 'none',
					stroke: fg,
					strokeWidth: 5.5
				},
				{ tag: 'line', x1: 410, y1: 440, x2: 470, y2: 440, stroke: fg, strokeWidth: 5.5 }
			];
		default:
			return [];
	}
}

/**
 * Generates a rotated smooth oval path (4 cubic Bezier segments) with no SVG transform attribute needed.
 */
function ovalPath(cx: number, cy: number, rx: number, ry: number, angleDeg: number): string {
	const k = 0.55228475;
	const rad = (angleDeg * Math.PI) / 180;
	const cos = Math.cos(rad);
	const sin = Math.sin(rad);
	const pt = (lx: number, ly: number) =>
		`${(cx + lx * cos - ly * sin).toFixed(1)} ${(cy + lx * sin + ly * cos).toFixed(1)}`;
	const mx = rx * k;
	const my = ry * k;

	return [
		`M${pt(0, -ry)}`,
		`C${pt(mx, -ry)} ${pt(rx, -my)} ${pt(rx, 0)}`,
		`C${pt(rx, my)} ${pt(mx, ry)} ${pt(0, ry)}`,
		`C${pt(-mx, ry)} ${pt(-rx, my)} ${pt(-rx, 0)}`,
		`C${pt(-rx, -my)} ${pt(-mx, -ry)} ${pt(0, -ry)}`,
		'Z'
	].join(' ');
}

/**
 * Generates a compact, high-legibility Vet Crew miniature paw (4 rounded toes + cushioned pad)
 * used inside icon marks such as House and Coin.
 */
function buildMiniPawPrimitives(
	cx: number,
	cy: number,
	scale: number,
	fill: string
): SvgPrimitive[] {
	const p = (nx: number, ny: number) =>
		`${(cx + nx * scale).toFixed(1)} ${(cy + ny * scale).toFixed(1)}`;

	const toes: [number, number, number, number, number][] = [
		[-0.66, -0.06, 0.21, 0.3, -22],
		[-0.24, -0.52, 0.22, 0.33, -8],
		[0.24, -0.52, 0.22, 0.33, 8],
		[0.66, -0.06, 0.21, 0.3, 22]
	];

	const padPath = [
		`M${p(0, -0.08)}`,
		`C${p(0.28, -0.08)} ${p(0.62, 0.24)} ${p(0.62, 0.48)}`,
		`C${p(0.62, 0.7)} ${p(0.42, 0.82)} ${p(0.22, 0.76)}`,
		`C${p(0.1, 0.72)} ${p(0.04, 0.64)} ${p(0, 0.64)}`,
		`C${p(-0.04, 0.64)} ${p(-0.1, 0.72)} ${p(-0.22, 0.76)}`,
		`C${p(-0.42, 0.82)} ${p(-0.62, 0.7)} ${p(-0.62, 0.48)}`,
		`C${p(-0.62, 0.24)} ${p(-0.28, -0.08)} ${p(0, -0.08)}`,
		'Z'
	].join(' ');

	return [
		...toes.map(([nx, ny, rx, ry, ang]) => ({
			tag: 'path' as const,
			d: ovalPath(cx + nx * scale, cy + ny * scale, rx * scale, ry * scale, ang),
			fill
		})),
		{ tag: 'path', d: padPath, fill }
	];
}

/**
 * Centered 512×512 vector primitives for individual per-site icons (distinct from the unified paw).
 * Sized inside the safe-zone (~100..412) with consistently rounded corners across every shape.
 */
export function getSiteMarkPrimitives(
	mark: Exclude<SiteMarkId, 'paw'>,
	fg: string,
	cutBg: string
): SvgPrimitive[] {
	switch (mark) {
		case 'medical-cross':
			return [
				{ tag: 'rect', x: 210, y: 110, width: 92, height: 292, rx: 28, fill: fg },
				{ tag: 'rect', x: 110, y: 210, width: 292, height: 92, rx: 28, fill: fg }
			];
		case 'stethoscope':
			return [
				{
					tag: 'path',
					d: 'M149 142 V222 C149 288 269 288 269 222 V142',
					fill: 'none',
					stroke: fg,
					strokeWidth: 32,
					strokeLinecap: 'round',
					strokeLinejoin: 'round'
				},
				{ tag: 'circle', cx: 161, cy: 136, r: 18, fill: fg },
				{ tag: 'circle', cx: 257, cy: 136, r: 18, fill: fg },
				{
					tag: 'path',
					d: 'M209 272 V340 C209 394 333 394 333 334 V280',
					fill: 'none',
					stroke: fg,
					strokeWidth: 32,
					strokeLinecap: 'round',
					strokeLinejoin: 'round'
				},
				{ tag: 'circle', cx: 333, cy: 254, r: 46, fill: fg },
				{ tag: 'circle', cx: 333, cy: 254, r: 18, fill: cutBg }
			];
		case 'emergency-siren':
			return [
				{
					tag: 'path',
					d: 'M256 96 V136',
					fill: 'none',
					stroke: fg,
					strokeWidth: 32,
					strokeLinecap: 'round'
				},
				{
					tag: 'path',
					d: 'M136 144 L168 176',
					fill: 'none',
					stroke: fg,
					strokeWidth: 32,
					strokeLinecap: 'round'
				},
				{
					tag: 'path',
					d: 'M376 144 L344 176',
					fill: 'none',
					stroke: fg,
					strokeWidth: 32,
					strokeLinecap: 'round'
				},
				{
					tag: 'path',
					d: 'M186 306 V246 A70 70 0 0 1 326 246 V306 Z',
					fill: fg,
					stroke: fg,
					strokeWidth: 24,
					strokeLinejoin: 'round'
				},
				{
					tag: 'path',
					d: 'M210 250 A48 48 0 0 1 246 204',
					fill: 'none',
					stroke: cutBg,
					strokeWidth: 20,
					strokeLinecap: 'round'
				},
				{ tag: 'rect', x: 132, y: 334, width: 248, height: 54, rx: 27, fill: fg }
			];
		case 'emergency-bolt':
			return [
				{
					tag: 'path',
					d: 'M278 112 L156 268 H248 L222 400 L356 238 H264 Z',
					fill: fg,
					stroke: fg,
					strokeWidth: 28,
					strokeLinejoin: 'round',
					strokeLinecap: 'round'
				}
			];
		case 'house':
			return [
				{
					tag: 'path',
					d: 'M256 130 L124 238 H158 V390 H354 V238 H388 Z',
					fill: fg,
					stroke: fg,
					strokeWidth: 28,
					strokeLinejoin: 'round'
				},
				...buildMiniPawPrimitives(256, 294, 60, cutBg)
			];
		case 'gamepad':
			return [
				{
					tag: 'path',
					d: 'M166 168 H346 C390 168 418 208 412 264 L400 344 C396 372 372 388 346 388 C326 388 314 376 300 352 Q294 336 278 336 H234 Q218 336 212 352 C198 376 186 388 166 388 C140 388 116 372 112 344 L100 264 C94 208 122 168 166 168 Z',
					fill: fg
				},
				{ tag: 'rect', x: 175, y: 214, width: 22, height: 70, rx: 8, fill: cutBg },
				{ tag: 'rect', x: 151, y: 238, width: 70, height: 22, rx: 8, fill: cutBg },
				{ tag: 'circle', cx: 344, cy: 232, r: 17, fill: cutBg },
				{ tag: 'circle', cx: 306, cy: 268, r: 17, fill: cutBg }
			];
		case 'tshirt':
			return [
				{
					tag: 'path',
					d: 'M190 132 C210 162 232 172 256 172 C280 172 302 162 322 132 L352 138 L408 188 L378 242 L338 220 V384 H174 V220 L134 242 L104 188 L160 138 Z',
					fill: fg,
					stroke: fg,
					strokeWidth: 24,
					strokeLinejoin: 'round',
					strokeLinecap: 'round'
				}
			];
		case 'coin':
			return [
				{ tag: 'circle', cx: 256, cy: 256, r: 168, fill: fg },
				{
					tag: 'circle',
					cx: 256,
					cy: 256,
					r: 132,
					fill: 'none',
					stroke: cutBg,
					strokeWidth: 16
				},
				...buildMiniPawPrimitives(256, 260, 74, cutBg)
			];
	}
}

/**
 * Single source of truth for favicon SVG geometry consumed by both `FaviconSvg.svelte` and `buildFaviconSvg()`.
 */
export function getFaviconSvgModel(config: FaviconRenderConfig): FaviconSvgModel {
	const { style, shape, colors, badge, mark = 'paw' } = config;

	let container: SvgPrimitive | null = null;
	if (shape === 'circle') {
		container = { tag: 'circle', cx: 256, cy: 256, r: 244, fill: colors.bg };
	} else if (shape === 'squircle') {
		container = { tag: 'rect', x: 16, y: 16, width: 480, height: 480, rx: 116, fill: colors.bg };
	} else if (shape === 'square') {
		container = { tag: 'rect', x: 0, y: 0, width: 512, height: 512, fill: colors.bg };
	} else if (shape === 'ring') {
		container = {
			tag: 'circle',
			cx: 256,
			cy: 256,
			r: 230,
			fill: 'none',
			stroke: colors.toes,
			strokeWidth: 28
		};
	}

	const pawTransform =
		shape === 'transparent'
			? PAW_CONTAINER_TRANSFORMS.transparent
			: PAW_CONTAINER_TRANSFORMS.framed;

	const hasSolidBg = shape === 'circle' || shape === 'squircle' || shape === 'square';
	const pawLayers: FaviconSvgLayer[] = [];
	let siteMarkPrimitives: SvgPrimitive[] = [];

	if (mark === 'paw') {
		if (style === 'solid' || style === 'duotone-inner') {
			pawLayers.push({
				toesFill: style === 'duotone-inner' ? colors.innerFill : colors.toes,
				padFill: style === 'duotone-inner' ? colors.innerFill : colors.pad,
				toes: SOLID_TOE_PATHS,
				pad: SOLID_PAD_PATH
			});
		}
		if (style === 'outline' || style === 'duotone-inner') {
			pawLayers.push({
				toesFill: colors.toes,
				padFill: colors.pad,
				fillRule: 'evenodd',
				toes: OUTLINE_TOE_PATHS,
				pad: OUTLINE_PAD_PATH
			});
		}
	} else {
		const cutBg = hasSolidBg ? colors.bg : '#13371B';
		siteMarkPrimitives = getSiteMarkPrimitives(mark, colors.toes, cutBg);
	}

	const badgeCircle =
		badge !== 'none'
			? {
					cx: 440,
					cy: 440,
					r: 66,
					fill: colors.badgeBg,
					...(hasSolidBg ? { stroke: colors.bg, strokeWidth: 10 } : {})
				}
			: null;

	return {
		container,
		pawTransform,
		pawLayers,
		siteMarkPrimitives,
		badgeCircle,
		badgeGlyphs: badge !== 'none' ? getBadgeGlyphPrimitives(badge, colors.badgeFg) : []
	};
}

function serializePrimitive(p: SvgPrimitive): string {
	switch (p.tag) {
		case 'circle': {
			const stroke = p.stroke
				? ` stroke="${escapeXmlAttr(p.stroke)}" stroke-width="${p.strokeWidth ?? 1}"`
				: '';
			return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${escapeXmlAttr(p.fill)}"${stroke}/>`;
		}
		case 'rect': {
			const rx = p.rx !== undefined ? ` rx="${p.rx}"` : '';
			const pos = p.x === 0 && p.y === 0 ? '' : ` x="${p.x}" y="${p.y}"`;
			return `<rect${pos} width="${p.width}" height="${p.height}"${rx} fill="${escapeXmlAttr(p.fill)}"/>`;
		}
		case 'path': {
			const stroke = p.stroke
				? ` stroke="${escapeXmlAttr(p.stroke)}" stroke-width="${p.strokeWidth ?? 1}"${p.strokeLinecap ? ` stroke-linecap="${p.strokeLinecap}"` : ''}${p.strokeLinejoin ? ` stroke-linejoin="${p.strokeLinejoin}"` : ''}`
				: '';
			return `<path d="${p.d}" fill="${escapeXmlAttr(p.fill)}"${stroke}/>`;
		}
		case 'ellipse':
			return `<ellipse cx="${p.cx}" cy="${p.cy}" rx="${p.rx}" ry="${p.ry}" fill="${escapeXmlAttr(p.fill)}" stroke="${escapeXmlAttr(p.stroke)}" stroke-width="${p.strokeWidth}"/>`;
		case 'line':
			return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" stroke="${escapeXmlAttr(p.stroke)}" stroke-width="${p.strokeWidth}"/>`;
	}
}

/**
 * Generates a clean, deterministic standalone SVG string (512×512) for download or export.
 */
export function buildFaviconSvg(config: FaviconRenderConfig, title = 'Vet Crew Favicon'): string {
	const model = getFaviconSvgModel(config);
	const safeTitle = escapeXmlText(title);
	const bgMarkup = model.container ? serializePrimitive(model.container) : '';

	const pawMarkup = model.pawLayers
		.map((layer) => {
			const toesFillAttr = escapeXmlAttr(layer.toesFill);
			const padFillAttr = escapeXmlAttr(layer.padFill);
			const ruleAttr = layer.fillRule ? ` fill-rule="${layer.fillRule}"` : '';
			const toesMarkup = layer.toes.map((d) => `<path d="${d}"/>`).join('');
			return `<g fill="${toesFillAttr}"${ruleAttr}>${toesMarkup}</g><g transform="${PAD_IN_PAW_TRANSFORM}" fill="${padFillAttr}"${ruleAttr}><path d="${layer.pad}"/></g>`;
		})
		.join('');

	const markMarkup =
		model.siteMarkPrimitives.length > 0
			? `<g id="site-mark">${model.siteMarkPrimitives.map(serializePrimitive).join('')}</g>`
			: `<g transform="${model.pawTransform}">${pawMarkup}</g>`;

	let badgeMarkup = '';
	if (model.badgeCircle) {
		const circleSvg = serializePrimitive({ tag: 'circle', ...model.badgeCircle });
		const glyphsSvg = model.badgeGlyphs.map(serializePrimitive).join('');
		badgeMarkup = `<g id="subbrand-badge">${circleSvg}${glyphsSvg}</g>`;
	}

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><title>${safeTitle}</title>${bgMarkup}${markMarkup}${badgeMarkup}</svg>`;
}
