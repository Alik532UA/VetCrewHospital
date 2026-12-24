<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';
	import SteleLayersBar from '#lib/components/brand/stele/SteleLayersBar.svelte';
	import {
		STELE_ARROW_PATH,
		STELE_DEPARTMENTS,
		formatSteleTitle,
		getSteleInnerPath,
		getSteleOuterPath
	} from '#lib/data/directorySteleData.ts';

	let { design }: { design: SteleDesign } = $props();

	let layout = $derived(design.layout);
	let outerPath = $derived(getSteleOuterPath(design.width, design.height, design.cornerRadius));
	let innerPath = $derived(
		getSteleInnerPath(
			design.width,
			design.height,
			design.borderOffset,
			design.cornerRadius,
			design.borderThickness
		)
	);
</script>

<div
	class="stele-preview-stage"
	class:stage--checker={design.stageTheme === 'checker'}
	class:is-active-target={design.activeColorTarget === 'stage'}
	style:background-color={design.activeStageBgHex}
	role="button"
	tabindex="0"
	aria-label={langStore.current === 'uk'
		? 'Тло прев’ю покажчика (клікніть для вибору кольору тла або на макет для налаштування)'
		: 'Preview stage background (click to select background color or on mockup to customize)'}
	onclick={(e) => {
		const target = e.target as HTMLElement | SVGElement | null;
		if (
			target &&
			!target.closest('.stele-interactive-shape') &&
			!target.closest('.stele-target-selector-bar') &&
			!target.closest('.stele-quick-actions')
		) {
			e.stopPropagation();
			design.selectTarget('stage');
		}
	}}
	onkeydown={(e) => {
		if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			e.stopPropagation();
			design.selectTarget('stage');
		}
	}}
>
	{#if design.activeColorTarget === 'stage'}
		<div class="stage-active-indicator">
			<span class="stage-active-badge">
				{langStore.current === 'uk' ? 'Тло прев’ю: активне' : 'Preview Bg: Active'}
			</span>
		</div>
	{/if}

	<div
		class="stele-canvas-wrapper"
		class:is-stage-active={design.activeColorTarget === 'stage'}
		style:max-width="{design.width * 0.95}px"
	>
		<!-- Interactive SVG Mockup -->
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 {design.width} {design.height}"
			class="stele-svg-render"
			style="overflow: visible;"
			aria-label="Комплексний навігаційний покажчик Vet Crew Hospital"
		>
			<defs>
				<style>
					.stele-text-render {
						font-family:
							Montserrat,
							-apple-system,
							BlinkMacSystemFont,
							'Segoe UI',
							Roboto,
							sans-serif;
						font-weight: 700;
						text-anchor: start;
						letter-spacing: 0.02em;
					}
				</style>
			</defs>

			<!-- Outer Beveled Board (Interactive Background) -->
			<path
				d={outerPath}
				fill={design.bgOracal.hex}
				class="stele-interactive-shape stele-bg-shape"
				class:is-active-target={design.activeColorTarget === 'bg'}
				onclick={(e) => {
					e.stopPropagation();
					design.selectTarget('bg');
				}}
				role="button"
				tabindex="0"
				aria-label={langStore.current === 'uk'
					? 'Вибрати фон стели для зміни кольору'
					: 'Select board background for color customization'}
				onkeydown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.stopPropagation();
						design.selectTarget('bg');
					}
				}}
			></path>
			{#if design.activeColorTarget === 'bg'}
				<path
					d={outerPath}
					fill="none"
					stroke="#22c55e"
					stroke-width="3"
					stroke-dasharray="10 6"
					class="stele-selection-ring"
					pointer-events="none"
				></path>
			{/if}

			<!-- Inner Decorative Frame (Interactive Border) -->
			<path
				d={innerPath}
				fill="none"
				stroke={design.activeBorderOracal.hex}
				stroke-width={design.borderThickness}
				stroke-linejoin="round"
				class="stele-interactive-shape stele-border-shape"
				class:is-active-target={design.activeColorTarget === 'border'}
				onclick={(e) => {
					e.stopPropagation();
					design.selectTarget('border');
				}}
				role="button"
				tabindex="0"
				aria-label={langStore.current === 'uk'
					? 'Вибрати рамку стели для зміни кольору'
					: 'Select border frame for color customization'}
				onkeydown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.stopPropagation();
						design.selectTarget('border');
					}
				}}
			></path>
			{#if design.activeColorTarget === 'border'}
				<path
					d={innerPath}
					fill="none"
					stroke="#22c55e"
					stroke-width={design.borderThickness + 4}
					stroke-dasharray="8 5"
					stroke-linejoin="round"
					class="stele-selection-ring"
					pointer-events="none"
				></path>
			{/if}

			<!-- Graphics Layer (Lines, Icons, Text, Arrows) -->
			<g
				class="stele-interactive-shape stele-fg-group"
				class:is-active-target={design.activeColorTarget === 'fg'}
				onclick={(e) => {
					e.stopPropagation();
					design.selectTarget('fg');
				}}
				role="button"
				tabindex="0"
				aria-label={langStore.current === 'uk'
					? 'Вибрати графіку (іконки, текст, лінії) для зміни кольору'
					: 'Select graphics (icons, text, dividers) for color customization'}
				onkeydown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.stopPropagation();
						design.selectTarget('fg');
					}
				}}
			>
				<!-- 6 Dividing Lines -->
				{#each Array(6) as _, i (i)}
					{@const lineY = layout.topY + (i + 1) * layout.rowH}
					<line
						x1={design.dividerInset}
						y1={lineY}
						x2={design.width - design.dividerInset}
						y2={lineY}
						stroke={design.fgOracal.hex}
						stroke-width={design.dividerThickness}
						stroke-linecap="round"
					></line>
				{/each}

				<!-- 7 Department Rows -->
				{#each STELE_DEPARTMENTS as dep, i (dep.id)}
					{@const cy = layout.topY + (i + 0.5) * layout.rowH}
					{@const iconY = cy - design.iconSize / 2}
					{@const arrowY = cy - layout.arrowSize / 2}

					<g id="preview-row-{dep.id}">
						<!-- Department Icon -->
						<g transform="translate({layout.iconX}, {iconY}) scale({layout.iconScale})">
							{#each dep.paths as p, pIdx (pIdx)}
								<path d={p} fill={design.fgOracal.hex}></path>
							{/each}
						</g>

						<!-- Department Title -->
						{#if dep.twoLines && dep.line1 && dep.line2}
							<text
								class="stele-text-render"
								x={layout.textX}
								y={cy - design.fontSize * 0.12}
								fill={design.fgOracal.hex}
								font-size="{design.fontSize}px"
							>
								{formatSteleTitle(dep.line1, design.textCase)}
							</text>
							<text
								class="stele-text-render"
								x={layout.textX}
								y={cy + design.fontSize * 0.95}
								fill={design.fgOracal.hex}
								font-size="{design.fontSize}px"
							>
								{formatSteleTitle(dep.line2, design.textCase)}
							</text>
						{:else}
							<text
								class="stele-text-render"
								x={layout.textX}
								y={cy + design.fontSize * 0.36}
								fill={design.fgOracal.hex}
								font-size="{design.fontSize}px"
							>
								{formatSteleTitle(dep.titleUk, design.textCase)}
							</text>
						{/if}

						<!-- Directional Arrow -->
						<g
							transform="translate({layout.arrowX}, {arrowY}) scale({layout.arrowScale}) rotate({design.arrowAngle} 12 12)"
						>
							<path
								d={STELE_ARROW_PATH}
								fill="none"
								stroke={design.fgOracal.hex}
								stroke-width="2.2"
								stroke-linecap="round"
								stroke-linejoin="round"
							></path>
						</g>
					</g>
				{/each}
			</g>
		</svg>
	</div>

	<SteleLayersBar {design} />
</div>

<style>
	/* WORKSPACE LAYOUT */

	@media (max-width: 720px) {
		.stele-preview-stage {
			padding: 1rem 0.5rem;
			min-height: 420px;
		}
	}

	/* STAGE COLUMN */

	.stele-preview-stage {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 100%;
		min-height: 580px;
		padding: 2.5rem 1.5rem 1.5rem 1.5rem;
		border-radius: 16px;
		border: 1px solid var(--border);
		position: relative;
		overflow: hidden;
		transition: background 0.2s ease;
	}

	.stage--checker {
		background-color: #f7f9f7;
		background-image:
			linear-gradient(45deg, #e9ece9 25%, transparent 25%),
			linear-gradient(-45deg, #e9ece9 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, #e9ece9 75%),
			linear-gradient(-45deg, transparent 75%, #e9ece9 75%);
		background-size: 20px 20px;
		background-position:
			0 0,
			0 10px,
			10px -10px,
			-10px 0;
	}

	:global(.dark) .stage--checker {
		background-color: #121a14;
		background-image:
			linear-gradient(45deg, #18231b 25%, transparent 25%),
			linear-gradient(-45deg, #18231b 25%, transparent 25%),
			linear-gradient(45deg, transparent 75%, #18231b 75%),
			linear-gradient(-45deg, transparent 75%, #18231b 75%);
	}

	/* CANVAS WRAPPER & SVG RENDER */
	.stele-canvas-wrapper {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		max-height: 720px;
		transition: max-width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
		filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.16));
		padding: 8px;
		box-sizing: border-box;
	}

	.stele-svg-render {
		width: 100%;
		height: auto;
		max-height: min(680px, calc(100dvh - 12rem));
		display: block;
		overflow: visible;
	}

	/* INTERACTIVE CANVAS MOCKUP SELECTION */
	.stele-interactive-shape {
		cursor: pointer;
		transition:
			filter 0.2s ease,
			opacity 0.2s ease;
	}

	.stele-bg-shape:hover {
		filter: brightness(1.05);
	}

	.stele-border-shape:hover {
		filter: brightness(1.15) drop-shadow(0 0 4px rgba(34, 197, 94, 0.6));
	}

	.stele-fg-group:hover {
		filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.75));
	}

	.stele-selection-ring {
		animation: steleDashRing 2s linear infinite;
	}

	@keyframes steleDashRing {
		to {
			stroke-dashoffset: -28;
		}
	}

	/* UNIFIED PHYSICAL DIMENSION & ORACAL LAYERS BAR */

	.stele-preview-stage.is-active-target {
		outline: 2px dashed #22c55e;
		outline-offset: -3px;
	}

	.stage-active-indicator {
		position: absolute;
		top: 10px;
		right: 12px;
		z-index: 10;
		pointer-events: none;
	}

	.stage-active-badge {
		font-size: 0.68rem;
		font-weight: 700;
		color: #22c55e;
		background: rgba(34, 197, 94, 0.14);
		border: 1px solid rgba(34, 197, 94, 0.35);
		padding: 0.2rem 0.55rem;
		border-radius: 9999px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		backdrop-filter: blur(4px);
	}
</style>
