<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperSwatch } from '#lib/data/wallpaperStudio.ts';

	interface Props {
		label: string;
		color: string;
		swatches: WallpaperSwatch[];
	}

	let { label, color = $bindable(), swatches }: Props = $props();
</script>

<div class="color-section-box">
	<div class="color-header">
		<span class="color-target-name">
			{label}
		</span>
		<span class="current-hex-tag" style="background-color: {color};">
			{color}
		</span>
	</div>
	<div class="swatches-grid">
		{#each swatches as c (c.hex)}
			<button
				type="button"
				class="swatch-btn"
				class:is-selected={color.toLowerCase() === c.hex.toLowerCase()}
				style="background-color: {c.hex};"
				onclick={() => (color = c.hex)}
				title="{c.name} ({c.hex})"
			>
				{#if color.toLowerCase() === c.hex.toLowerCase()}
					<svg
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke={c.textColor}
						stroke-width="3.5"
					>
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
				{/if}
			</button>
		{/each}
		<label
			class="custom-color-picker-label"
			title={langStore.current === 'uk' ? 'Власний колір' : 'Custom Color'}
		>
			<input type="color" bind:value={color} class="native-color-input" />
			<span class="picker-icon">🎨</span>
		</label>
	</div>
</div>

<style>
	.color-section-box {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		border-radius: 10px;
		padding: 0.65rem 0.85rem;
	}

	.color-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.color-target-name {
		font-size: 0.78rem;
		font-weight: 700;
		color: var(--fg);
	}

	.current-hex-tag {
		font-size: 0.7rem;
		font-weight: 800;
		padding: 0.15rem 0.45rem;
		border-radius: 4px;
		color: #ffffff;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
		font-family: monospace;
	}

	.swatches-grid {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-wrap: wrap;
	}

	.swatch-btn {
		width: 26px;
		height: 26px;
		border-radius: 6px;
		border: 1px solid rgba(0, 0, 0, 0.15);
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.12s ease;
		padding: 0;
	}

	.swatch-btn:hover {
		transform: scale(1.15);
	}

	.swatch-btn.is-selected {
		box-shadow: 0 0 0 2px var(--brand-gold);
		transform: scale(1.1);
	}

	.custom-color-picker-label {
		position: relative;
		width: 26px;
		height: 26px;
		border-radius: 6px;
		border: 1px dashed var(--border-hover);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		font-size: 0.8rem;
	}

	.native-color-input {
		position: absolute;
		opacity: 0;
		width: 100%;
		height: 100%;
		cursor: pointer;
	}
</style>
