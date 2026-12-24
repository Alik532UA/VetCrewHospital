<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';

	let { design }: { design: WallpaperDesign } = $props();
</script>

<div class="preview-column">
	<div class="preview-wrapper">
		<div
			class="device-bezel"
			class:is-pc={design.device === 'pc'}
			class:is-phone={design.device === 'phone'}
		>
			{#if design.device === 'pc'}
				<div class="pc-topbar">
					<span class="pc-cam"></span>
				</div>
			{:else}
				<div class="phone-dynamic-island">
					<span class="phone-camera"></span>
				</div>
			{/if}

			<!-- REAL-TIME SCALABLE VECTOR CANVAS PREVIEW -->
			<div class="screen-canvas" style:aspect-ratio={design.device === 'pc' ? '16 / 9' : '9 / 16'}>
				<!-- Safe SVG embedding for crisp GPU preview -->
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html design.svg}
			</div>

			{#if design.device === 'pc'}
				<div class="pc-stand-hint"></div>
			{/if}
		</div>
	</div>

	<!-- Scale slider bar below preview -->
	<div class="scale-bar">
		<div class="scale-label-row">
			<span class="scale-title">
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" x2="16.65" y1="21" y2="16.65"></line>
					<line x1="11" x2="11" y1="8" y2="14"></line>
					<line x1="8" x2="14" y1="11" y2="11"></line>
				</svg>
				<span>
					{langStore.current === 'uk' ? 'Розмір символу на екрані:' : 'Emblem Scale on Screen:'}
				</span>
			</span>
			<span class="scale-val-badge">{design.logoScale}%</span>
		</div>

		<div class="scale-controls">
			<input
				type="range"
				min="15"
				max="75"
				step="1"
				class="scale-range"
				bind:value={design.logoScale}
				aria-label={langStore.current === 'uk' ? 'Розмір логотипу' : 'Emblem scale'}
			/>
			<div class="scale-quick-chips">
				<button
					type="button"
					class="scale-chip"
					class:is-active={design.logoScale === 25}
					onclick={() => (design.logoScale = 25)}
				>
					25% (Міні)
				</button>
				<button
					type="button"
					class="scale-chip"
					class:is-active={design.logoScale === 38}
					onclick={() => (design.logoScale = 38)}
				>
					38% (Баланс)
				</button>
				<button
					type="button"
					class="scale-chip"
					class:is-active={design.logoScale === 55}
					onclick={() => (design.logoScale = 55)}
				>
					55% (Акцент)
				</button>
			</div>
		</div>
	</div>

	<!-- Shape / Badge options -->
	<div class="badge-option-bar">
		<span class="badge-opt-label">
			{langStore.current === 'uk' ? 'Форма підкладки:' : 'Emblem Badge:'}
		</span>
		<div class="pill-group">
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.badgeShape === 'none'}
				onclick={() => (design.badgeShape = 'none')}
			>
				<span>{langStore.current === 'uk' ? 'Без плашки' : 'None'}</span>
			</button>
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.badgeShape === 'circle'}
				onclick={() => (design.badgeShape = 'circle')}
			>
				<span>{langStore.current === 'uk' ? 'Кругла' : 'Circle'}</span>
			</button>
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.badgeShape === 'square'}
				onclick={() => (design.badgeShape = 'square')}
			>
				<span>{langStore.current === 'uk' ? 'Квадрат' : 'Square'}</span>
			</button>
		</div>
	</div>
</div>

<style>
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

	.pill-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		border-color: transparent;
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	/* PREVIEW COLUMN */
	.preview-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.preview-wrapper {
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--checker-bg, #0d1710);
		border: 1px solid var(--border);
		border-radius: 18px;
		padding: 2rem;
		min-height: 440px;
		position: relative;
		overflow: hidden;
	}

	/* DEVICE BEZEL */
	.device-bezel {
		position: relative;
		background: #181c19;
		box-shadow:
			0 20px 50px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(255, 255, 255, 0.08);
		display: flex;
		flex-direction: column;
		transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.device-bezel.is-pc {
		width: 100%;
		max-width: 580px;
		border-radius: 12px;
		padding: 8px 8px 12px 8px;
	}

	.pc-topbar {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 10px;
	}

	.pc-cam {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: #333d36;
	}

	.pc-stand-hint {
		width: 120px;
		height: 10px;
		background: linear-gradient(180deg, #2a332c 0%, #151a16 100%);
		align-self: center;
		margin-top: 4px;
		border-radius: 0 0 6px 6px;
	}

	.device-bezel.is-phone {
		width: 250px;
		border-radius: 36px;
		padding: 10px;
		box-shadow:
			0 25px 60px rgba(0, 0, 0, 0.5),
			0 0 0 2px #2d3830;
	}

	.phone-dynamic-island {
		position: absolute;
		top: 14px;
		left: 50%;
		transform: translateX(-50%);
		width: 65px;
		height: 16px;
		background: #000000;
		border-radius: 10px;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding-right: 8px;
	}

	.phone-camera {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: #112217;
	}

	.screen-canvas {
		width: 100%;
		overflow: hidden;
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.device-bezel.is-phone .screen-canvas {
		border-radius: 28px;
	}

	.screen-canvas :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* SCALE BAR */
	.scale-bar {
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 0.9rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.scale-label-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.scale-title {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--fg);
	}

	.scale-val-badge {
		background: var(--panel-bg);
		border: 1px solid var(--border);
		padding: 0.2rem 0.55rem;
		border-radius: 6px;
		font-size: 0.8rem;
		font-weight: 800;
		color: var(--brand-leaf);
	}

	.scale-controls {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.scale-range {
		flex: 1;
		accent-color: var(--brand-leaf);
		cursor: pointer;
	}

	.scale-quick-chips {
		display: inline-flex;
		gap: 3px;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 9px;
		flex-wrap: wrap;
	}

	.scale-chip {
		padding: 0.25rem 0.55rem;
		border-radius: 6px;
		background: transparent;
		border: 1px solid transparent;
		color: var(--fg-secondary);
		font-size: 0.72rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.scale-chip:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.scale-chip.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		border-color: transparent;
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.badge-option-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 12px;
		padding: 0.75rem 1.1rem;
	}

	.badge-opt-label {
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--fg-secondary);
	}

	@media (max-width: 640px) {
		.preview-wrapper {
			padding: 0.75rem 0.5rem;
			min-height: 280px;
		}

		.device-bezel.is-phone {
			width: min(250px, 100%);
		}

		.scale-bar {
			flex-wrap: wrap;
			gap: 0.5rem;
		}

		.badge-option-bar {
			flex-wrap: wrap;
			gap: 0.5rem;
		}
	}
</style>
