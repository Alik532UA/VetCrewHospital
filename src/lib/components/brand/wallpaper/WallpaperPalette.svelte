<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';
	import type { WallpaperColors, WallpaperSwatch } from '#lib/data/wallpaperStudio.ts';
	import WallpaperColorRow from '#lib/components/brand/wallpaper/WallpaperColorRow.svelte';

	interface Props {
		design: WallpaperDesign;
		swatches: WallpaperSwatch[];
	}

	let { design, swatches }: Props = $props();

	/** Лише ті кольори, які видно на вибраному знаку. */
	let rows = $derived.by(() => {
		const uk = langStore.current === 'uk';
		const { symbolType, badgeShape, selectedAnimal } = design;
		const list: { key: keyof WallpaperColors; label: string }[] = [
			{ key: 'bg', label: uk ? '1. Колір тла шпалер' : '1. Wallpaper Background' }
		];
		if (badgeShape !== 'none') {
			list.push({ key: 'badgeBg', label: uk ? '2. Колір підкладки знака' : '2. Badge Background' });
		}
		if (symbolType === 'butterfly') {
			list.push({ key: 'butterfly', label: uk ? 'Колір метелика' : 'Butterfly Color' });
		} else if (symbolType === 'animal') {
			list.push({
				key: 'animal',
				label: uk
					? `Колір тварини (${selectedAnimal.nameUk})`
					: `Animal Color (${selectedAnimal.nameEn})`
			});
		} else {
			list.push(
				{ key: 'toes', label: uk ? 'Пальці лапи (4 елементи)' : 'Paw Toes (4 toes)' },
				{ key: 'pad', label: uk ? 'Подушечка лапи' : 'Paw Center Pad' },
				{ key: 'vetCrew', label: uk ? 'Напис «VET CREW»' : 'Text «VET CREW»' }
			);
			if (symbolType === 'hospital') {
				list.push({ key: 'hospital', label: uk ? 'Напис «HOSPITAL»' : 'Text «HOSPITAL»' });
			}
		}
		return list;
	});
</script>

<div class="palette-column">
	<h3 class="palette-panel-title">
		{langStore.current === 'uk' ? 'Детальне налаштування кольорів' : 'Detailed Color Palette'}
	</h3>

	{#each rows as { key, label } (key)}
		<WallpaperColorRow {label} {swatches} bind:color={design.colors[key]} />
	{/each}
</div>

<style>
	/* PALETTE COLUMN */
	.palette-column {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 16px;
		padding: 1.25rem;
	}

	.palette-panel-title {
		font-size: 0.95rem;
		font-weight: 800;
		color: var(--fg);
		margin: 0 0 0.35rem 0;
	}
</style>
