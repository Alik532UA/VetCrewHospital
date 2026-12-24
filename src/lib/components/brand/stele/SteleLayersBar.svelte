<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';

	let { design }: { design: SteleDesign } = $props();
</script>

<!-- Physical Dimension Caption & Unified Oracal Layers Bar -->
<div class="stele-dimension-badge stele-target-selector-bar">
	<span class="dim-label">{design.width} × {design.height} мм</span>
	<div
		class="stele-oracal-films-tag target-mode-buttons"
		role="toolbar"
		aria-label="Шари покажчика та плівки Oracal"
	>
		<!-- Background Layer -->
		<button
			type="button"
			class="film-pill film-pill-btn target-mode-btn"
			class:is-active={design.activeColorTarget === 'bg'}
			onclick={(e) => {
				e.stopPropagation();
				design.selectTarget('bg');
			}}
			title={langStore.current === 'uk'
				? `Фон стели: ORACAL ${design.bgOracal.code} ${design.bgOracal.nameEn} (${design.bgOracal.nameUk})`
				: `Stele base: ORACAL ${design.bgOracal.code} ${design.bgOracal.nameEn}`}
		>
			<span class="film-swatch" style:background-color={design.bgOracal.hex}></span>
			<span class="layer-role-name">{langStore.current === 'uk' ? 'Фон:' : 'Base:'}</span>
			<strong class="layer-oracal-code">{design.bgOracal.code}</strong>
			<span class="layer-oracal-name">{design.bgOracal.nameEn}</span>
		</button>

		<span class="film-divider">+</span>

		<!-- Graphics Layer -->
		<button
			type="button"
			class="film-pill film-pill-btn target-mode-btn"
			class:is-active={design.activeColorTarget === 'fg'}
			onclick={(e) => {
				e.stopPropagation();
				design.selectTarget('fg');
			}}
			title={langStore.current === 'uk'
				? `Графіка: ORACAL ${design.fgOracal.code} ${design.fgOracal.nameEn} (${design.fgOracal.nameUk})`
				: `Graphics: ORACAL ${design.fgOracal.code} ${design.fgOracal.nameEn}`}
		>
			<span class="film-swatch" style:background-color={design.fgOracal.hex}></span>
			<span class="layer-role-name">
				{langStore.current === 'uk'
					? design.isBorderLinked
						? 'Графіка/рамка:'
						: 'Графіка:'
					: design.isBorderLinked
						? 'Graphics/border:'
						: 'Graphics:'}
			</span>
			<strong class="layer-oracal-code">{design.fgOracal.code}</strong>
			<span class="layer-oracal-name">{design.fgOracal.nameEn}</span>
		</button>

		<!-- Border Layer (when unlinked) -->
		{#if !design.isBorderLinked}
			<span class="film-divider">+</span>
			<button
				type="button"
				class="film-pill film-pill-btn target-mode-btn"
				class:is-active={design.activeColorTarget === 'border'}
				onclick={(e) => {
					e.stopPropagation();
					design.selectTarget('border');
				}}
				title={langStore.current === 'uk'
					? `Рамка: ORACAL ${design.borderOracal.code} ${design.borderOracal.nameEn} (${design.borderOracal.nameUk})`
					: `Frame border: ORACAL ${design.borderOracal.code} ${design.borderOracal.nameEn}`}
			>
				<span class="film-swatch" style:background-color={design.borderOracal.hex}></span>
				<span class="layer-role-name">
					{langStore.current === 'uk' ? 'Рамка:' : 'Border:'}
				</span>
				<strong class="layer-oracal-code">{design.borderOracal.code}</strong>
				<span class="layer-oracal-name">{design.borderOracal.nameEn}</span>
			</button>
		{/if}

		<span class="film-divider">•</span>

		<!-- Stage Preview Background Layer -->
		<button
			type="button"
			class="film-pill film-pill-btn target-mode-btn stage-pill-btn"
			class:is-active={design.activeColorTarget === 'stage'}
			onclick={(e) => {
				e.stopPropagation();
				design.selectTarget('stage');
			}}
			title={langStore.current === 'uk'
				? `Тло прев’ю: ${design.stageTheme} (${design.activeStageBgHex ?? 'прозоре'})`
				: `Preview stage background: ${design.stageTheme}`}
		>
			{#if design.stageTheme === 'checker'}
				<span class="film-swatch swatch--checker" title="Сітка"></span>
			{:else}
				<span class="film-swatch" style:background-color={design.activeStageBgHex ?? '#f0f3ef'}
				></span>
			{/if}
			<span class="layer-role-name">
				{langStore.current === 'uk' ? 'Тло прев’ю:' : 'Stage:'}
			</span>
			<strong class="layer-oracal-code">{design.stageTheme.toUpperCase()}</strong>
		</button>

		<!-- Deselect button (shown when design.activeColorTarget is not null) -->
		{#if design.activeColorTarget !== null}
			<button
				type="button"
				class="film-pill film-pill-btn target-mode-btn clear-target-btn"
				onclick={(e) => {
					e.stopPropagation();
					design.clearSelection();
				}}
				title={langStore.current === 'uk'
					? 'Прибрати виділення для чистого скріншоту (Esc або клік повз макет)'
					: 'Clear selection for clean screenshot (Esc or click outside)'}
			>
				<span class="clear-icon">✕</span>
				<span>{langStore.current === 'uk' ? 'Без виділення' : 'Deselect'}</span>
			</button>
		{/if}
	</div>
</div>

<style>
	/* DIMENSION BADGE (Red bold italic caption from reference photo) */
	.stele-dimension-badge {
		margin-top: 1.25rem;
		text-align: center;
	}

	.dim-label {
		font-family: Montserrat, sans-serif;
		font-style: italic;
		font-size: 1.4rem;
		font-weight: 800;
		color: #d32f2f;
		letter-spacing: 0.04em;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
	}

	:global(.dark) .dim-label {
		color: #ff5252;
	}

	/* UNIFIED PHYSICAL DIMENSION & ORACAL LAYERS BAR */
	.stele-dimension-badge {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-top: 1.25rem;
		text-align: center;
		gap: 0.55rem;
		width: 100%;
	}

	.dim-label {
		font-size: 1.15rem;
		font-weight: 800;
		color: #e02424;
		letter-spacing: 0.05em;
		font-style: italic;
	}

	.stele-oracal-films-tag {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.target-mode-buttons {
		display: inline-flex;
	}

	.film-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.35rem 0.65rem;
		border-radius: 9999px;
		border: 1px solid var(--border);
		background: var(--bg-primary);
		font-size: 0.74rem;
		font-weight: 500;
		color: var(--text-primary);
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
		cursor: pointer;
		transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.layer-role-name {
		font-size: 0.72rem;
		color: var(--text-secondary);
		font-weight: 600;
	}

	.layer-oracal-code {
		font-size: 0.74rem;
		font-weight: 700;
	}

	.layer-oracal-name {
		font-size: 0.7rem;
		color: var(--text-secondary);
	}

	.film-pill-btn {
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.film-pill-btn:hover {
		border-color: #00783f;
		transform: translateY(-1px);
		box-shadow: 0 3px 8px rgba(0, 120, 63, 0.15);
	}

	.film-pill-btn.is-active {
		border-color: #00783f;
		background: rgba(0, 120, 63, 0.12);
		box-shadow: 0 0 0 2px rgba(0, 120, 63, 0.35);
		color: #00783f;
		font-weight: 700;
	}

	:global(.dark) .film-pill-btn.is-active {
		color: #4ade80;
		border-color: #4ade80;
		box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.35);
	}

	.film-swatch {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		border: 1px solid rgba(0, 0, 0, 0.2);
		flex-shrink: 0;
	}

	.film-divider {
		font-weight: 700;
		color: var(--text-secondary);
		font-size: 0.85rem;
		opacity: 0.6;
	}

	.clear-target-btn {
		color: var(--text-secondary);
		border-color: rgba(239, 68, 68, 0.3);
		background: rgba(239, 68, 68, 0.04);
	}

	.clear-target-btn:hover {
		color: #ef4444;
		border-color: #ef4444;
		background: rgba(239, 68, 68, 0.1);
	}

	:global(.dark) .clear-target-btn:hover {
		color: #f87171;
		border-color: #f87171;
	}

	.clear-icon {
		font-weight: 800;
		font-size: 0.72rem;
	}

	.film-swatch.swatch--checker {
		background-color: #ffffff;
		background-image:
			linear-gradient(45deg, #d1d5db 25%, transparent 25%),
			linear-gradient(-45deg, #d1d5db 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, #d1d5db 75%),
			linear-gradient(-45deg, transparent 75%, #d1d5db 75%);
		background-size: 6px 6px;
		background-position:
			0 0,
			0 3px,
			3px -3px,
			-3px 0;
	}
</style>
