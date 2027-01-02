<script lang="ts">
	import { getAbortSignal } from 'svelte';
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';
	import { langStore } from '#lib/lang.svelte.ts';
	import { logService } from '#lib/services/logService.svelte.ts';
	import {
		WALLPAPER_PRESETS,
		animalFilePath,
		extractAnimalInner,
		type WallpaperSwatch
	} from '#lib/data/wallpaperStudio.ts';
	import WallpaperToolbar from '#lib/components/brand/wallpaper/WallpaperToolbar.svelte';
	import WallpaperPreview from '#lib/components/brand/wallpaper/WallpaperPreview.svelte';
	import WallpaperPalette from '#lib/components/brand/wallpaper/WallpaperPalette.svelte';
	import WallpaperDownloadBar from '#lib/components/brand/wallpaper/WallpaperDownloadBar.svelte';

	let { brandColors }: { brandColors: WallpaperSwatch[] } = $props();

	const design = new WallpaperDesign();

	// SVG тварини вантажиться, лише коли її вибрано, і лишається в пам'яті.
	$effect(() => {
		if (design.symbolType !== 'animal') return;
		const key = design.animalKey;
		if (design.animalSvgs[key]) return;

		const signal = getAbortSignal();
		fetch(asset(animalFilePath(design.selectedAnimal, design.animalIconStyle) as AssetPath), {
			signal
		})
			.then((res) => (res.ok ? res.text() : ''))
			.then((text) => {
				if (!signal.aborted && text) design.addAnimalSvg(key, extractAnimalInner(text));
			})
			.catch((e) => {
				if (signal.aborted) return;
				logService.warn('brand', 'Failed to fetch animal SVG', e);
			});
	});
</script>

<div class="wallpaper-studio">
	<!-- 1. TOP CONTROL BAR: Device & Resolution & Symbol -->
	<WallpaperToolbar {design} />

	<!-- 2. QUICK ONE-CLICK PRESETS -->
	<div class="presets-bar">
		<span class="presets-title">
			{langStore.current === 'uk' ? 'Швидкі пресети ролей:' : 'Quick Role Presets:'}
		</span>
		<div class="presets-scroll">
			{#each WALLPAPER_PRESETS as p (p.id)}
				<button
					type="button"
					class="role-preset-btn"
					onclick={() => design.applyPreset(p)}
					title={langStore.current === 'uk' ? p.descUk : p.descEn}
				>
					<span class="preset-dot" style="background-color: {p.bg}; border-color: {p.toes};"></span>
					<span class="preset-name">{langStore.current === 'uk' ? p.nameUk : p.nameEn}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- 3. MAIN WORKSPACE: PREVIEW (LEFT) + DETAILED PALETTE (RIGHT) -->
	<div class="workspace-grid">
		<!-- LEFT: INTERACTIVE DEVICE PREVIEW -->
		<WallpaperPreview {design} />

		<!-- RIGHT: DETAILED PALETTE ACCORDION / PANELS (QUESTION 3 - OPTION B) -->
		<WallpaperPalette {design} swatches={brandColors} />
	</div>

	<!-- 4. BOTTOM ACTION & DOWNLOAD BAR -->
	<WallpaperDownloadBar {design} />
</div>

<style>
	.wallpaper-studio {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		width: 100%;
		max-width: 100%;
		min-width: 0;
		container-type: inline-size;
	}

	/* PRESETS BAR */
	.presets-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 0.75rem 1rem;
	}

	.presets-title {
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--fg-secondary);
		white-space: nowrap;
	}

	.presets-scroll {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		flex: 1 1 auto;
	}

	.role-preset-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.4rem 0.8rem;
		border-radius: 9px;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		color: var(--fg);
		font-size: 0.8rem;
		font-weight: 600;
		white-space: nowrap;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.role-preset-btn:hover {
		border-color: var(--brand-gold);
		transform: translateY(-1px);
	}

	.preset-dot {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		border: 2px solid;
		display: inline-block;
	}

	/* WORKSPACE GRID */
	.workspace-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 340px);
		gap: 1.5rem;
		align-items: start;
		width: 100%;
		max-width: 100%;
		min-width: 0;
	}

	/* RESPONSIVE */
	@media (max-width: 960px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@container (max-width: 960px) {
		.workspace-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 640px) {
		.presets-bar {
			align-items: flex-start;
		}

		.presets-title {
			width: 100%;
			margin-bottom: 0.15rem;
		}
	}
</style>
