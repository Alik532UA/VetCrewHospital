import { ANIMALS, type AnimalCategory, type AnimalIconStyle } from '../data/animals';
import {
	WALLPAPER_RESOLUTIONS,
	buildWallpaperSvg,
	filterAnimals,
	wallpaperFilename,
	type BadgeShape,
	type WallpaperColors,
	type WallpaperDevice,
	type WallpaperPreset,
	type WallpaperResolution,
	type WallpaperSymbol
} from '../data/wallpaperStudio';

/** Стан студії шпалер: що намальовано, якими кольорами і в якому розмірі. */
export class WallpaperDesign {
	device = $state<WallpaperDevice>('pc');
	resolution = $state<WallpaperResolution>('4k');
	symbolType = $state<WallpaperSymbol>('vetcrew');
	badgeShape = $state<BadgeShape>('none');
	logoScale = $state<number>(38);
	colors = $state<WallpaperColors>({
		bg: '#262626',
		badgeBg: '#13371B',
		toes: '#93C84A',
		pad: '#93C84A',
		vetCrew: '#93C84A',
		hospital: '#598F3A',
		butterfly: '#FFB327',
		animal: '#93C84A'
	});

	selectedAnimalId = $state<string>('owl');
	animalIconStyle = $state<AnimalIconStyle>('solid');
	animalCategory = $state<AnimalCategory | 'all'>('all');
	animalSearch = $state<string>('');
	/** Завантажені SVG тварин за ключем `animalKey`. */
	animalSvgs = $state.raw<Record<string, string>>({});

	dimensions = $derived(WALLPAPER_RESOLUTIONS[this.device][this.resolution]);
	selectedAnimal = $derived(ANIMALS.find((a) => a.id === this.selectedAnimalId) ?? ANIMALS[0]!);
	animalKey = $derived(`${this.selectedAnimal.id}_${this.animalIconStyle}`);
	filteredAnimals = $derived(filterAnimals(this.animalCategory, this.animalSearch));

	svg = $derived(
		buildWallpaperSvg({
			width: this.dimensions.width,
			height: this.dimensions.height,
			symbol: this.symbolType,
			badge: this.badgeShape,
			scale: this.logoScale,
			colors: this.colors,
			animalInner: this.animalSvgs[this.animalKey] ?? ''
		})
	);

	filename = $derived(
		wallpaperFilename(
			this.symbolType,
			this.selectedAnimal.id,
			this.animalIconStyle,
			this.device,
			this.resolution
		)
	);

	applyPreset(preset: WallpaperPreset) {
		const { bg, badgeBg, toes, pad, vetCrew, hospital, butterfly, animal } = preset;
		this.colors = { bg, badgeBg, toes, pad, vetCrew, hospital, butterfly, animal };
		this.badgeShape = preset.badge;
	}

	addAnimalSvg(key: string, inner: string) {
		this.animalSvgs = { ...this.animalSvgs, [key]: inner };
	}
}
