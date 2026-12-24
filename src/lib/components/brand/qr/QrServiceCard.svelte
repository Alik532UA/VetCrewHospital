<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { QrDesign } from '#lib/controllers/qrDesign.svelte.ts';
	import OracalColorPicker from '#lib/components/brand/OracalColorPicker.svelte';
	import QrShapePicker from '#lib/components/brand/QrShapePicker.svelte';
	import QrTransformControls from '#lib/components/brand/QrTransformControls.svelte';
	import QrDownloadButtons from '#lib/components/brand/qr/QrDownloadButtons.svelte';
	import { REVIEW_FILES, WEBSITE_FILES, type ServiceId } from '#lib/data/qrShowcase.ts';
	import { plaqueDataUri, serviceFilename, type QrForegrounds } from '#lib/data/qrStudio.ts';

	interface Props {
		design: QrDesign;
		id: ServiceId;
		index: number;
		foregrounds: QrForegrounds;
	}

	let { design, id, index, foregrounds }: Props = $props();

	let plaque = $derived(design.servicePlaque(id));
	let filename = $derived(serviceFilename(plaque, design.reviewVariant, design.websiteVariant));
</script>

<div class="qr-card service-card">
	<!-- Card Header with Title, Badge, and Reorder Arrows -->
	<div class="card-top-bar">
		<div class="title-and-badge">
			<span
				class="order-num-pill"
				title={langStore.current === 'uk'
					? `Позиція ${index + 1} з 4`
					: `Position ${index + 1} of 4`}
			>
				#{index + 1}
			</span>
			<h4 class="service-title">
				{#if id === 'wifi'}
					Wi-Fi
				{:else if id === 'instagram'}
					Instagram
				{:else if id === 'reviews'}
					{langStore.current === 'uk' ? 'Відгуки' : 'Reviews'}
				{:else if id === 'website'}
					{langStore.current === 'uk' ? 'Сайт' : 'Website'}
				{/if}
			</h4>
		</div>

		<!-- Left / Right Reorder Controls -->
		<div class="reorder-buttons-group">
			<button
				type="button"
				class="reorder-arrow-btn"
				disabled={index === 0}
				onclick={() => design.moveService(index, -1)}
				title={langStore.current === 'uk' ? 'Перемістити ліворуч' : 'Move left'}
				aria-label={langStore.current === 'uk' ? 'Перемістити ліворуч' : 'Move left'}
			>
				←
			</button>
			<button
				type="button"
				class="reorder-arrow-btn"
				disabled={index === design.serviceOrder.length - 1}
				onclick={() => design.moveService(index, 1)}
				title={langStore.current === 'uk' ? 'Перемістити праворуч' : 'Move right'}
				aria-label={langStore.current === 'uk' ? 'Перемістити праворуч' : 'Move right'}
			>
				→
			</button>
		</div>
	</div>

	<!-- Visual Preview Stage -->
	<div class="qr-preview-stage stage--{design.stageTheme}" class:is-nobg={!design.withBg}>
		<img src={plaqueDataUri(plaque, foregrounds)} alt={id} class="qr-svg-render" loading="lazy" />
	</div>

	<!-- Card Meta & Color Pickers -->
	<div class="card-meta">
		<!-- Color Controls -->
		<div class="card-color-pickers">
			{#if design.withBg}
				<OracalColorPicker
					selectedColor={plaque.bg}
					onselect={(c) => (design.cardBgColors[id] = c)}
					label={langStore.current === 'uk' ? 'Плівка фону:' : 'Background Film:'}
					compact
					align={index > 1 ? 'right' : 'left'}
				/>
			{/if}

			{#if !design.syncFgColors}
				<OracalColorPicker
					selectedColor={plaque.fg}
					onselect={(c) => (design.cardFgColors[id] = c)}
					label={langStore.current === 'uk' ? 'Плівка графіки/QR:' : 'Graphics Film:'}
					compact
					align={index > 1 ? 'right' : 'left'}
				/>
			{/if}
		</div>

		<!-- Per-card Shape & Transform controls -->
		{#if design.withBg}
			<div class="card-shape-controls">
				<QrShapePicker
					selectedShapeId={plaque.transform.shapeId}
					onselect={(s) => design.setCardTransform(id, { shapeId: s.id })}
					label={langStore.current === 'uk' ? 'Форма підкладки:' : 'Shape:'}
					colorHex={plaque.bg.hex}
					compact
					align={index > 1 ? 'right' : 'left'}
				/>
				<QrTransformControls
					rotation={plaque.transform.rotation}
					flipX={plaque.transform.flipX}
					scale={plaque.transform.scale}
					offsetX={plaque.transform.offsetX}
					offsetY={plaque.transform.offsetY}
					onchange={(t) => design.setCardTransform(id, t)}
					compact
					label={langStore.current === 'uk' ? 'Трансформація:' : 'Transform:'}
				/>
			</div>
		{/if}

		<!-- Subvariants (for Reviews and Website) -->
		{#if id === 'reviews'}
			<div class="subvariant-section">
				<span class="subvariant-title">
					{langStore.current === 'uk' ? 'Варіант напису:' : 'Variant:'}
				</span>
				<div class="subvariant-pills">
					{#each ['vidhuk', 'google-reviews', 'reviews'] as const as v (v)}
						<button
							type="button"
							class="sub-pill"
							class:is-active={design.reviewVariant === v}
							onclick={() => (design.reviewVariant = v)}
						>
							{langStore.current === 'uk' ? REVIEW_FILES[v].labelUk : REVIEW_FILES[v].labelEn}
						</button>
					{/each}
				</div>
			</div>
		{:else if id === 'website'}
			<div class="subvariant-section">
				<span class="subvariant-title">
					{langStore.current === 'uk' ? 'Версія іконки:' : 'Icon Version:'}
				</span>
				<div class="subvariant-pills">
					{#each ['v2', 'v1'] as const as v (v)}
						<button
							type="button"
							class="sub-pill"
							class:is-active={design.websiteVariant === v}
							onclick={() => (design.websiteVariant = v)}
						>
							{langStore.current === 'uk' ? WEBSITE_FILES[v].labelUk : WEBSITE_FILES[v].labelEn}
						</button>
					{/each}
				</div>
			</div>
		{/if}
	</div>

	<!-- Actions: SVG & PNG Downloads -->
	<div class="qr-actions">
		<QrDownloadButtons
			{plaque}
			{foregrounds}
			stageTheme={design.stageTheme}
			{filename}
			svgTitle="{langStore.current === 'uk' ? 'Завантажити SVG' : 'Download SVG'}: {filename}.svg"
			align={index >= 2 ? 'right' : 'left'}
		/>
	</div>
</div>

<style>
	.card-shape-controls {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding-top: 0.45rem;
		border-top: 1px dashed var(--border);
	}

	.qr-card {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		border-radius: 18px;
		overflow: visible;
		transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
	}

	/* Elevate card when color picker or PNG menu is open so subsequent grid items never overlay it */
	.qr-card:has(:global(.is-open)),
	.qr-card:has(:global(.picker-popover)),
	.qr-card:has(:global(.png-menu-dropdown)),
	.qr-card:focus-within {
		z-index: 60;
	}

	.qr-card:hover {
		transform: translateY(-3px);
		border-color: var(--border-hover);
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
	}

	.qr-card:hover:has(:global(.is-open)),
	.qr-card:hover:has(:global(.picker-popover)),
	.qr-card:hover:has(:global(.png-menu-dropdown)),
	.qr-card:hover:focus-within {
		z-index: 60;
	}

	/* Card Top Bar (Title + Reorder Controls) */
	.card-top-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.85rem 1rem 0.65rem;
		border-bottom: 1px solid var(--border);
	}

	.title-and-badge {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-width: 0;
	}

	.order-num-pill {
		font-size: 0.72rem;
		font-weight: 800;
		font-family: monospace;
		padding: 0.15rem 0.45rem;
		border-radius: 6px;
		background: var(--bg-secondary);
		color: var(--fg-secondary);
		border: 1px solid var(--border);
		flex-shrink: 0;
	}

	.service-title {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 700;
		color: var(--fg-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.reorder-buttons-group {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
		background: var(--bg-secondary);
		padding: 0.2rem;
		border-radius: 7px;
		border: 1px solid var(--border);
		flex-shrink: 0;
	}

	.reorder-arrow-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		border: 1px solid transparent;
		border-radius: 5px;
		background: transparent;
		color: var(--fg-secondary);
		font-size: 0.88rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.15s ease;
		line-height: 1;
	}

	.reorder-arrow-btn:hover:not(:disabled) {
		background: var(--panel-bg);
		color: var(--fg-primary);
		border-color: var(--border-hover);
		transform: scale(1.08);
	}

	.reorder-arrow-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	/* PREVIEW STAGE */
	.qr-preview-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.75rem 1rem;
		background: var(--bg-secondary);
		min-height: 230px;
		border-bottom: 1px solid var(--border);
		position: relative;
	}

	.qr-preview-stage.is-nobg {
		background-image:
			linear-gradient(45deg, rgba(0, 0, 0, 0.04) 25%, transparent 25%),
			linear-gradient(-45deg, rgba(0, 0, 0, 0.04) 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, rgba(0, 0, 0, 0.04) 75%),
			linear-gradient(-45deg, transparent 75%, rgba(0, 0, 0, 0.04) 75%);
		background-size: 16px 16px;
		background-position:
			0 0,
			0 8px,
			8px -8px,
			-8px 0px;
	}

	:global(.dark) .qr-preview-stage.is-nobg {
		background-image:
			linear-gradient(45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
			linear-gradient(-45deg, rgba(255, 255, 255, 0.04) 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%),
			linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.04) 75%);
	}

	.qr-svg-render {
		max-width: 100%;
		max-height: 200px;
		width: auto;
		height: auto;
		object-fit: contain;
		filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.08));
		transition: transform 0.25s ease;
	}

	.qr-card:hover .qr-svg-render {
		transform: scale(1.04);
	}

	/* CARD META */
	.card-meta {
		padding: 1rem 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		flex: 1;
	}

	.card-meta:has(:global(.is-open)),
	.card-meta:has(:global(.picker-popover)),
	.card-meta:focus-within {
		position: relative;
		z-index: 40;
	}

	.card-color-pickers {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.card-color-pickers :global(.oracal-picker-wrapper) {
		width: 100%;
	}

	.card-color-pickers :global(.oracal-picker-wrapper.is-open) {
		position: relative;
		z-index: 50;
	}

	/* SUBVARIANTS */
	.subvariant-section {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding-top: 0.55rem;
		border-top: 1px solid var(--border);
	}

	.subvariant-title {
		font-size: 0.68rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--fg-secondary);
	}

	.subvariant-pills {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 3px;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 9px;
	}

	.sub-pill {
		padding: 0.25rem 0.55rem;
		border-radius: 6px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--fg-secondary);
		font-size: 0.72rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.sub-pill:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.sub-pill.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	/* ACTIONS */
	.qr-actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.45rem;
		padding: 0 0.85rem 0.95rem;
		min-width: 0;
		box-sizing: border-box;
	}

	.qr-actions:has(:global(.is-open)),
	.qr-actions:has(:global(.png-menu-dropdown)),
	.qr-actions:focus-within {
		position: relative;
		z-index: 45;
	}

	.qr-actions :global(.png-dropdown-wrap) {
		width: 100%;
		min-width: 0;
	}
</style>
