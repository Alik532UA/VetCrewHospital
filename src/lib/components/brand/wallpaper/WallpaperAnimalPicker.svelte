<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';
	import { ANIMALS } from '#lib/data/animals.ts';

	let { design }: { design: WallpaperDesign } = $props();
</script>

<div class="animal-picker-panel">
	<div class="animal-filter-row">
		<div class="animal-filter-left">
			<div
				class="style-toggle-group"
				role="radiogroup"
				aria-label={langStore.current === 'uk' ? 'Стиль іконок' : 'Icon style'}
			>
				<button
					type="button"
					class="style-toggle-btn"
					class:is-active={design.animalIconStyle === 'solid'}
					onclick={() => (design.animalIconStyle = 'solid')}
					role="radio"
					aria-checked={design.animalIconStyle === 'solid'}
					title={langStore.current === 'uk' ? 'Суцільний силует' : 'Solid silhouette'}
				>
					<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<circle cx="12" cy="12" r="9"></circle>
					</svg>

					<span>{langStore.current === 'uk' ? 'Силует' : 'Solid'}</span>
				</button>
				<button
					type="button"
					class="style-toggle-btn"
					class:is-active={design.animalIconStyle === 'linear'}
					onclick={() => (design.animalIconStyle = 'linear')}
					role="radio"
					aria-checked={design.animalIconStyle === 'linear'}
					title={langStore.current === 'uk' ? 'Лінійний контур' : 'Linear outline'}
				>
					<svg
						width="12"
						height="12"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2.2"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="8"></circle>
					</svg>

					<span>{langStore.current === 'uk' ? 'Контур' : 'Linear'}</span>
				</button>
			</div>

			<div class="cat-pills">
				<button
					type="button"
					class="cat-chip"
					class:is-active={design.animalCategory === 'all'}
					onclick={() => (design.animalCategory = 'all')}
				>
					{langStore.current === 'uk' ? `Усі (${ANIMALS.length})` : `All (${ANIMALS.length})`}
				</button>
				<button
					type="button"
					class="cat-chip"
					class:is-active={design.animalCategory === 'birds'}
					onclick={() => (design.animalCategory = 'birds')}
				>
					{langStore.current === 'uk' ? 'Птахи' : 'Birds'}
				</button>

				<button
					type="button"
					class="cat-chip"
					class:is-active={design.animalCategory === 'reptiles'}
					onclick={() => (design.animalCategory = 'reptiles')}
				>
					{langStore.current === 'uk' ? 'Рептилії' : 'Reptiles'}
				</button>
				<button
					type="button"
					class="cat-chip"
					class:is-active={design.animalCategory === 'mammals'}
					onclick={() => (design.animalCategory = 'mammals')}
				>
					{langStore.current === 'uk' ? 'Ссавці' : 'Mammals'}
				</button>
				<button
					type="button"
					class="cat-chip"
					class:is-active={design.animalCategory === 'exotics'}
					onclick={() => (design.animalCategory = 'exotics')}
				>
					{langStore.current === 'uk' ? 'Екзотичні' : 'Exotics'}
				</button>
			</div>
		</div>

		<input
			type="search"
			class="animal-search-input"
			placeholder={langStore.current === 'uk' ? 'Пошук тварини...' : 'Search animal...'}
			bind:value={design.animalSearch}
		/>
	</div>

	<div class="animal-chips-grid">
		{#each design.filteredAnimals as a (a.id)}
			<button
				type="button"
				class="animal-chip-btn"
				class:is-selected={design.selectedAnimalId === a.id}
				onclick={() => (design.selectedAnimalId = a.id)}
			>
				<span class="chip-num">{a.num}</span>
				<span class="chip-name">{langStore.current === 'uk' ? a.nameUk : a.nameEn}</span>
			</button>
		{/each}
	</div>
</div>

<style>
	/* ANIMAL PICKER PANEL */
	.animal-picker-panel {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 1rem;
		margin-top: 0.25rem;
	}

	.animal-filter-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.animal-filter-left {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.style-toggle-group {
		display: inline-flex;
		align-items: center;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 10px;
		gap: 3px;
	}

	.style-toggle-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.32rem 0.65rem;
		font-size: 0.76rem;
		font-weight: 600;
		color: var(--fg-secondary);
		background: transparent;
		border: 1px solid transparent;
		border-radius: 7px;
		cursor: pointer;
		transition: all 0.18s ease;
		white-space: nowrap;
	}

	.style-toggle-btn:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.style-toggle-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.cat-pills {
		display: inline-flex;
		gap: 3px;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 10px;
		flex-wrap: wrap;
		width: fit-content;
		max-width: 100%;
	}

	.cat-chip {
		padding: 0.3rem 0.65rem;
		border-radius: 7px;
		background: transparent;
		border: 1px solid transparent;
		color: var(--fg-secondary);
		font-size: 0.78rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.cat-chip:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.cat-chip.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		border-color: transparent;
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.animal-search-input {
		padding: 0.35rem 0.75rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--fg);
		font-size: 0.82rem;
		width: 180px;
	}

	.animal-chips-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(130px, 100%), 1fr));
		gap: 0.45rem;
		max-height: 180px;
		overflow-y: auto;
		padding-right: 4px;
	}

	.animal-chip-btn {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.35rem 0.6rem;
		border-radius: 8px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		color: var(--fg);
		font-size: 0.78rem;
		font-weight: 500;
		cursor: pointer;
		text-align: left;
		transition: all 0.15s ease;
	}

	.animal-chip-btn:hover {
		border-color: var(--brand-leaf);
		color: var(--brand-leaf);
	}

	.animal-chip-btn.is-selected {
		background: rgba(89, 143, 58, 0.15);
		border-color: var(--brand-leaf);
		color: var(--brand-leaf);
		font-weight: 700;
	}

	.chip-num {
		font-size: 0.7rem;
		opacity: 0.6;
		font-family: monospace;
	}
</style>
