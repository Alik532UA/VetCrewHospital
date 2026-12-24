<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { QrDesign } from '#lib/controllers/qrDesign.svelte.ts';
	import OracalColorPicker from '#lib/components/brand/OracalColorPicker.svelte';
	import QrShapePicker from '#lib/components/brand/QrShapePicker.svelte';
	import QrTransformControls from '#lib/components/brand/QrTransformControls.svelte';
	import QrDownloadButtons from '#lib/components/brand/qr/QrDownloadButtons.svelte';
	import { plaqueDataUri, templateFilename, type QrForegrounds } from '#lib/data/qrStudio.ts';

	interface Props {
		design: QrDesign;
		foregrounds: QrForegrounds;
	}

	let { design, foregrounds }: Props = $props();

	let plaque = $derived(design.template);
</script>

<div class="master-template-section">
	<div class="master-template-card">
		<div class="template-stage-wrap stage--{design.stageTheme}">
			<img
				src={plaqueDataUri(plaque, foregrounds)}
				alt={langStore.current === 'uk'
					? 'Фоновий контейнер (Шаблон)'
					: 'Plaque Background Template'}
				class="template-svg-render"
				loading="lazy"
			/>
		</div>

		<div class="template-info-wrap">
			<div class="template-header-row">
				<div class="template-title-meta">
					<span class="template-badge">
						{langStore.current === 'uk' ? 'Окремий шаблон' : 'Master Template'}
					</span>
					<h3 class="template-title">
						{langStore.current === 'uk'
							? 'Фоновий контейнер (Підкладка під плотер)'
							: 'Background Container (Plaque)'}
					</h3>
				</div>
				<span class="template-dims">800 × 800 px</span>
			</div>

			<p class="template-desc">
				{langStore.current === 'uk'
					? 'Базовий векторний контур фірмової підкладки госпіталю для різки на плотері з плівки ORACAL® 641 та монтажу на стіну чи двері.'
					: 'Master vector cut-contour of the hospital plaque for plotter cutting from ORACAL® 641 vinyl and mounting.'}
			</p>

			<div class="template-controls-row">
				<div class="color-control-inline">
					<OracalColorPicker
						selectedColor={plaque.bg}
						onselect={(c) => (design.cardBgColors.background = c)}
						label={langStore.current === 'uk' ? 'Плівка підкладки:' : 'Plaque Film:'}
						align="left"
					/>

					{#if design.withBg}
						<QrShapePicker
							selectedShapeId={plaque.transform.shapeId}
							onselect={(s) => design.setCardTransform('background', { shapeId: s.id })}
							label={langStore.current === 'uk' ? 'Форма підкладки:' : 'Shape:'}
							colorHex={plaque.bg.hex}
							compact
						/>
						<QrTransformControls
							rotation={plaque.transform.rotation}
							flipX={plaque.transform.flipX}
							scale={plaque.transform.scale}
							offsetX={plaque.transform.offsetX}
							offsetY={plaque.transform.offsetY}
							onchange={(t) => design.setCardTransform('background', t)}
							compact
							label={langStore.current === 'uk' ? 'Трансформація:' : 'Transform:'}
						/>
					{/if}
				</div>

				<div class="template-actions">
					<QrDownloadButtons
						{plaque}
						{foregrounds}
						stageTheme={design.stageTheme}
						filename={templateFilename(plaque)}
					/>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	/* MASTER TEMPLATE SECTION */
	.master-template-section {
		display: flex;
		flex-direction: column;
	}

	.master-template-card {
		position: relative;
		display: flex;
		align-items: stretch;
		background: var(--panel-bg);
		border: 1px dashed var(--border-hover);
		border-radius: 18px;
		overflow: visible;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
		transition: all 0.25s ease;
	}

	.master-template-card:has(:global(.is-open)),
	.master-template-card:has(:global(.picker-popover)),
	.master-template-card:has(:global(.png-menu-dropdown)),
	.master-template-card:focus-within {
		z-index: 50;
	}

	.master-template-card:hover {
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
		border-color: var(--brand-leaf, #598f3a);
	}

	.template-stage-wrap {
		width: 240px;
		min-width: 200px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background: var(--bg-secondary);
		border-right: 1px solid var(--border);
		border-radius: 17px 0 0 17px;
	}

	.template-svg-render {
		max-width: 100%;
		max-height: 150px;
		width: auto;
		height: auto;
		object-fit: contain;
		filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1));
		transition: transform 0.25s ease;
	}

	.master-template-card:hover .template-svg-render {
		transform: scale(1.05);
	}

	.template-info-wrap {
		flex: 1;
		padding: 1.5rem 1.8rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1rem;
	}

	.template-header-row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.template-title-meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.template-badge {
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: 0.22rem 0.55rem;
		border-radius: 6px;
		background: var(--bg-secondary);
		color: var(--fg-secondary);
		border: 1px solid var(--border);
	}

	.template-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--fg-primary);
	}

	.template-dims {
		font-size: 0.76rem;
		font-family: monospace;
		font-weight: 800;
		color: var(--fg-secondary);
		background: var(--bg-secondary);
		padding: 0.25rem 0.55rem;
		border-radius: 6px;
		border: 1px solid var(--border);
	}

	.template-desc {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--fg-secondary);
		max-width: 780px;
	}

	.template-controls-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		flex-wrap: wrap;
		padding-top: 0.8rem;
		border-top: 1px solid var(--border);
	}

	.color-control-inline {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.template-actions {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	@media (max-width: 820px) {
		.master-template-card {
			flex-direction: column;
		}

		.template-stage-wrap {
			width: 100%;
			border-right: none;
			border-bottom: 1px solid var(--border);
			border-radius: 17px 17px 0 0;
		}
	}

	@container (max-width: 820px) {
		.master-template-card {
			flex-direction: column;
		}

		.template-stage-wrap {
			width: 100%;
			border-right: none;
			border-bottom: 1px solid var(--border);
			border-radius: 17px 17px 0 0;
		}
	}
</style>
