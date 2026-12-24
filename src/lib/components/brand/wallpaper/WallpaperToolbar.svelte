<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';
	import { BUTTERFLY_PATH_D } from '#lib/data/wallpaperStudio.ts';
	import WallpaperAnimalPicker from '#lib/components/brand/wallpaper/WallpaperAnimalPicker.svelte';

	let { design }: { design: WallpaperDesign } = $props();
</script>

<div class="studio-header-card">
	<!-- Device Segmented Control -->
	<div class="control-group">
		<span class="control-label">
			{langStore.current === 'uk' ? 'Пристрій та формат:' : 'Device & Format:'}
		</span>
		<div class="pill-group" role="tablist">
			<button
				type="button"
				role="tab"
				class="pill-btn"
				class:is-active={design.device === 'pc'}
				onclick={() => (design.device = 'pc')}
			>
				<svg
					width="17"
					height="17"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect width="20" height="14" x="2" y="3" rx="2"></rect>
					<line x1="8" x2="16" y1="21" y2="21"></line>
					<line x1="12" x2="12" y1="17" y2="21"></line>
				</svg>
				<span>ПК / Монітор (16:9)</span>
			</button>

			<button
				type="button"
				role="tab"
				class="pill-btn"
				class:is-active={design.device === 'phone'}
				onclick={() => (design.device = 'phone')}
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect width="14" height="20" x="5" y="2" rx="3"></rect>
					<line x1="12" x2="12.01" y1="18" y2="18"></line>
				</svg>
				<span>Смартфон (9:16)</span>
			</button>
		</div>
	</div>

	<!-- Resolution Selector -->
	<div class="control-group">
		<span class="control-label">
			{langStore.current === 'uk' ? 'Роздільна здатність:' : 'Resolution:'}
		</span>
		<div class="pill-group">
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.resolution === 'fhd'}
				onclick={() => (design.resolution = 'fhd')}
			>
				<span>FHD</span>
				<span class="pill-sub">{design.device === 'pc' ? '1080p' : '1080×1920'}</span>
			</button>

			<button
				type="button"
				class="pill-btn"
				class:is-active={design.resolution === '2k'}
				onclick={() => (design.resolution = '2k')}
			>
				<span>2K QHD</span>
				<span class="pill-sub">{design.device === 'pc' ? '1440p' : '1440×2560'}</span>
			</button>

			<button
				type="button"
				class="pill-btn highlight-gold"
				class:is-active={design.resolution === '4k'}
				onclick={() => (design.resolution = '4k')}
			>
				<span>4K Ultra HD</span>
				<span class="pill-sub">{design.device === 'pc' ? '2160p' : '2160×3840'}</span>
			</button>
		</div>
	</div>

	<!-- Symbol Type Selector -->
	<div class="control-group">
		<span class="control-label">
			{langStore.current === 'uk' ? 'Символ на шпалерах:' : 'Emblem on Wallpaper:'}
		</span>
		<div class="pill-group wrap-pills">
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.symbolType === 'vetcrew'}
				onclick={() => (design.symbolType = 'vetcrew')}
			>
				<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<circle cx="4.5" cy="9.5" r="2.2"></circle>
					<circle cx="9.2" cy="5.5" r="2.2"></circle>
					<circle cx="14.8" cy="5.5" r="2.2"></circle>
					<circle cx="19.5" cy="9.5" r="2.2"></circle>

					<path
						d="M17.34 14.86c-.87-1.02-1.6-1.89-2.48-2.49-1.68-1.15-4.04-1.15-5.72 0-.88.6-1.61 1.47-2.48 2.49-1.22 1.43-2.16 3.16-1.44 4.88.75 1.78 2.71 2.26 4.3 1.95.8-.16 1.63-.69 2.48-.69s1.69.53 2.48.69c1.59.31 3.55-.17 4.3-1.95.72-1.72-.22-3.45-1.44-4.88z"
					></path>
				</svg>
				<span>Vet Crew</span>
			</button>

			<button
				type="button"
				class="pill-btn"
				class:is-active={design.symbolType === 'hospital'}
				onclick={() => (design.symbolType = 'hospital')}
			>
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path
						d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
					></path>
					<path d="M12 9v4"></path>
					<path d="M10 11h4"></path>
				</svg>
				<span>Vet Crew Hospital</span>
			</button>

			<button
				type="button"
				class="pill-btn"
				class:is-active={design.symbolType === 'butterfly'}
				onclick={() => (design.symbolType = 'butterfly')}
			>
				<svg width="15" height="15" viewBox="0 0 260 300" fill="currentColor" aria-hidden="true">
					<path d={BUTTERFLY_PATH_D}></path>
				</svg>

				<span>
					{langStore.current === 'uk' ? 'Метелик' : 'Butterfly'}
				</span>
			</button>

			<button
				type="button"
				class="pill-btn"
				class:is-active={design.symbolType === 'animal'}
				onclick={() => (design.symbolType = 'animal')}
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<circle cx="11" cy="4" r="2"></circle>
					<circle cx="18" cy="8" r="2"></circle>
					<circle cx="20" cy="16" r="2"></circle>

					<path d="M9 10a5 5 0 0 1 5 5v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4a5 5 0 0 1 5-5z"></path>
				</svg>
				<span>
					{langStore.current === 'uk'
						? `Тварина: ${design.selectedAnimal.nameUk}`
						: `Animal: ${design.selectedAnimal.nameEn}`}
				</span>
			</button>
		</div>
	</div>

	<!-- Animal Selection Drawer/Bar (visible when animal symbol is selected) -->
	{#if design.symbolType === 'animal'}
		<WallpaperAnimalPicker {design} />
	{/if}
</div>

<style>
	/* STUDIO HEADER */
	.studio-header-card {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 16px;
		padding: 1.25rem;
	}

	.control-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.control-label {
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--fg-secondary);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.pill-group {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 10px;
		width: fit-content;
		max-width: 100%;
	}

	.wrap-pills {
		flex-wrap: wrap;
	}

	.pill-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.45rem 0.85rem;
		border-radius: 7px;
		background: transparent;
		border: 1px solid transparent;
		color: var(--fg-secondary);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.pill-btn:hover:not(.is-active) {
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
		color: var(--fg-primary);
	}

	.pill-btn.is-active,
	.pill-btn.highlight-gold.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		border-color: transparent;
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.pill-sub {
		font-size: 0.72rem;
		opacity: 0.85;
		margin-left: 2px;
	}
</style>
