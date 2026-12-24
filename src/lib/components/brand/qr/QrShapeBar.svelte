<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { QrDesign } from '#lib/controllers/qrDesign.svelte.ts';
	import IosToggle from '#lib/components/IosToggle.svelte';
	import QrShapePicker from '#lib/components/brand/QrShapePicker.svelte';
	import QrTransformControls from '#lib/components/brand/QrTransformControls.svelte';

	let { design }: { design: QrDesign } = $props();
</script>

<div class="shape-master-bar">
	<div class="shape-bar-left">
		<QrShapePicker
			selectedShapeId={design.sharedBgTransform.shapeId}
			onselect={(s) => design.setSharedTransform({ shapeId: s.id })}
			label={langStore.current === 'uk' ? 'Загальна форма для всіх:' : 'Master Background Shape:'}
			colorHex={design.cardBgColors.background.hex}
			align="left"
		/>

		<QrTransformControls
			rotation={design.sharedBgTransform.rotation}
			flipX={design.sharedBgTransform.flipX}
			scale={design.sharedBgTransform.scale}
			offsetX={design.sharedBgTransform.offsetX}
			offsetY={design.sharedBgTransform.offsetY}
			onchange={(t) => design.setSharedTransform(t)}
			label={langStore.current === 'uk' ? 'Трансформація:' : 'Transform:'}
		/>
	</div>

	<div class="shape-bar-right">
		<button
			type="button"
			class="action-btn apply-all-btn"
			onclick={() => design.applyShapeToAll()}
			title={langStore.current === 'uk'
				? 'Застосувати цю форму та кут до всіх 4 табличок'
				: 'Apply this shape & transform to all 4 plaques'}
		>
			<svg
				width="13"
				height="13"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.2"
				aria-hidden="true"
			>
				<polyline points="20 6 9 17 4 12"></polyline>
			</svg>
			<span>{langStore.current === 'uk' ? 'Застосувати до всіх' : 'Apply to all'}</span>
		</button>

		<IosToggle
			bind:checked={design.syncBgShapes}
			label={langStore.current === 'uk' ? 'Синхронізувати форму' : 'Linked Shape'}
			title={langStore.current === 'uk'
				? 'Синхронізація: зміна форми в будь-якій табличці змінюватиме всі інші'
				: 'Link shapes: editing shape in any plaque syncs all others'}
		/>
	</div>
</div>

<style>
	.action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.45rem 0.8rem;
		font-size: 0.8rem;
		font-weight: 600;
		border-radius: 9px;
		border: 1px solid var(--border);
		background: var(--bg-primary);
		color: var(--fg-primary);
		cursor: pointer;
		transition: all 0.2s ease;
		white-space: nowrap;
		user-select: none;
	}

	.action-btn:hover {
		background: var(--border);
		border-color: var(--fg-secondary);
	}

	/* MASTER SHAPE & ROTATION BAR */
	.shape-master-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
		flex-wrap: wrap;
		padding: 0.85rem 1.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 14px;
		position: relative;
	}

	.shape-master-bar:has(:global(.is-open)),
	.shape-master-bar:has(:global(.picker-popover)),
	.shape-master-bar:has(:global(.shape-picker-popover)),
	.shape-master-bar:focus-within {
		z-index: 55;
	}

	.shape-bar-left {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		flex-wrap: wrap;
	}

	.shape-bar-right {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.apply-all-btn {
		background: rgba(89, 143, 58, 0.12);
		border-color: var(--brand-leaf, #598f3a);
		color: var(--brand-leaf, #598f3a);
		font-weight: 600;
	}

	.apply-all-btn:hover {
		background: var(--brand-leaf, #598f3a);
		color: #ffffff;
	}

	@media (max-width: 600px) {
		.action-btn {
			width: 100%;
			justify-content: center;
		}
	}

	@container (max-width: 600px) {
		.action-btn {
			width: 100%;
			justify-content: center;
		}
	}
</style>
