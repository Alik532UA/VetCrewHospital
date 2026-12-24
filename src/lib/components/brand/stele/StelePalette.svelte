<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';
	import IosToggle from '#lib/components/IosToggle.svelte';
	import { CopyFeedback } from '#lib/utils/copyFeedback.svelte.ts';
	import { STELE_ORACAL_PRESETS, getOracalColorByCode } from '#lib/data/directorySteleData.ts';
	import { buildSteleFilmSpec } from '#lib/data/steleStudio.ts';

	let { design }: { design: SteleDesign } = $props();

	const specCopy = new CopyFeedback('stele film spec');

	function copySpec() {
		specCopy.copy(
			buildSteleFilmSpec({
				bg: design.bgOracal,
				fg: design.fgOracal,
				border: design.activeBorderOracal,
				width: design.width,
				borderThickness: design.borderThickness
			})
		);
	}
</script>

<!-- 6. ORACAL 641 Vinyl Film Palette -->
<div class="control-card oracal-card">
	<div class="card-title-row">
		<div class="oracal-title-group">
			<span class="card-section-title">
				{langStore.current === 'uk'
					? '6. Палітра плівок ORACAL® 641 (Matt)'
					: '6. ORACAL® 641 Film Palette (Matt)'}
			</span>
			<span class="oracal-badge">Oracal 641</span>
		</div>
		<button
			type="button"
			class="invert-btn"
			onclick={() => design.invertColors()}
			title={langStore.current === 'uk' ? 'Поміняти місцями фон і текст' : 'Invert colors'}
		>
			⇄ {langStore.current === 'uk' ? 'Інверсія' : 'Invert'}
		</button>
	</div>

	<p class="oracal-subtitle">
		{langStore.current === 'uk'
			? 'Фіксована палітра з 59 матових плівок серії 641 Economy Cal для плотерної порізки та виробництва покажчика.'
			: 'Fixed palette of 59 matte films from series 641 Economy Cal for plotter cutting.'}
	</p>

	<!-- Quick Oracal Presets -->
	<div class="section-micro-header">
		<span>
			{langStore.current === 'uk' ? 'Готові поєднання плівок:' : 'Curated Film Pairs:'}
		</span>
	</div>
	<div class="color-preset-pills">
		{#each STELE_ORACAL_PRESETS as p (p.id)}
			{@const bgCol = getOracalColorByCode(p.bgCode)}
			{@const fgCol = getOracalColorByCode(p.fgCode)}
			<button
				type="button"
				class="color-preset-btn"
				class:is-active={design.activePresetId === p.id}
				onclick={() => design.applyPreset(p)}
				title={langStore.current === 'uk' ? p.descriptionUk : p.descriptionEn}
			>
				<span class="dual-dot">
					<span class="dot-bg" style:background-color={bgCol?.hex}></span>
					<span class="dot-fg" style:background-color={fgCol?.hex}></span>
				</span>
				<span class="preset-name">{langStore.current === 'uk' ? p.nameUk : p.nameEn}</span>
				<span class="oracal-code-hint">{p.bgCode}+{p.fgCode}</span>
			</button>
		{/each}
	</div>

	<!-- Border link option -->
	<div class="border-link-toggle-wrap">
		<IosToggle
			bind:checked={design.isBorderLinked}
			label={langStore.current === 'uk'
				? 'Колір рамки однаковий з текстом та іконками'
				: 'Sync border color with graphics'}
		/>
	</div>

	<!-- Live Specification & Copy Button -->
	<div class="oracal-spec-summary">
		<div class="spec-header">
			<span class="spec-title">
				📋 {langStore.current === 'uk'
					? 'Специфікація плівок для друкарні / плотера:'
					: 'Film Production Spec:'}
			</span>
			<button
				type="button"
				class="copy-spec-btn"
				class:is-copied={specCopy.copied}
				onclick={copySpec}
			>
				{#if specCopy.copied}
					✓ {langStore.current === 'uk' ? 'Скопійовано!' : 'Copied!'}
				{:else}
					📋 {langStore.current === 'uk' ? 'Скопіювати артикули' : 'Copy Spec'}
				{/if}
			</button>
		</div>
		<div class="spec-items">
			<div class="spec-row">
				<span class="spec-tag">{langStore.current === 'uk' ? 'Фон стели:' : 'Base:'}</span>
				<strong class="spec-val">
					ORACAL® 641 {design.bgOracal.code}
					{design.bgOracal.nameEn} ({design.bgOracal.nameUk})
				</strong>
				<span class="spec-hex">{design.bgOracal.hex}</span>
			</div>
			<div class="spec-row">
				<span class="spec-tag">
					{langStore.current === 'uk' ? 'Графіка:' : 'Text/Icons:'}
				</span>
				<strong class="spec-val">
					ORACAL® 641 {design.fgOracal.code}
					{design.fgOracal.nameEn} ({design.fgOracal.nameUk})
				</strong>
				<span class="spec-hex">{design.fgOracal.hex}</span>
			</div>
			<div class="spec-row">
				<span class="spec-tag">{langStore.current === 'uk' ? 'Рамка:' : 'Border:'}</span>
				<strong class="spec-val">
					ORACAL® 641 {design.activeBorderOracal.code}
					{design.activeBorderOracal.nameEn} ({design.activeBorderOracal.nameUk})
				</strong>
				<span class="spec-hex">{design.activeBorderOracal.hex}</span>
			</div>
		</div>
	</div>
</div>

<style>
	/* CONTROLS SIDEBAR */

	.control-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: 1rem 1.15rem;
		border-radius: 14px;
		background: var(--bg-primary);
		border: 1px solid var(--border);
	}

	.card-title-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.card-section-title {
		font-size: 0.88rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	/* COLOR PRESETS */
	.invert-btn {
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.2rem 0.5rem;
		border-radius: 6px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--text-primary);
		cursor: pointer;
	}

	.color-preset-pills {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.color-preset-btn {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.4rem 0.6rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--text-primary);
		font-size: 0.8rem;
		cursor: pointer;
		transition: all 0.15s ease;
		text-align: left;
	}

	.color-preset-btn:hover {
		border-color: #598f3a;
	}

	.color-preset-btn.is-active {
		border-color: #598f3a;
		background: rgba(89, 143, 58, 0.14);
		font-weight: 700;
	}

	/* ORACAL 641 CONTROLS */
	.oracal-card {
		position: relative;
	}

	.oracal-title-group {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.oracal-badge {
		font-size: 0.65rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		padding: 0.2rem 0.5rem;
		border-radius: 9999px;
		background: #00783f;
		color: #ffffff;
	}

	.oracal-subtitle {
		font-size: 0.78rem;
		color: var(--text-secondary);
		line-height: 1.4;
		margin: 0.25rem 0 0.75rem 0;
	}

	.section-micro-header {
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--text-secondary);
		margin-top: 0.75rem;
		margin-bottom: 0.35rem;
	}

	.dual-dot {
		display: inline-flex;
		align-items: center;
		position: relative;
		width: 22px;
		height: 14px;
	}

	.dot-bg,
	.dot-fg {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		border: 1px solid rgba(0, 0, 0, 0.2);
		position: absolute;
	}

	.dot-bg {
		left: 0;
		z-index: 1;
	}

	.dot-fg {
		right: 0;
		z-index: 2;
	}

	.preset-name {
		font-size: 0.78rem;
		font-weight: 600;
	}

	.oracal-code-hint {
		font-size: 0.7rem;
		font-weight: 700;
		color: var(--text-secondary);
		background: rgba(0, 0, 0, 0.06);
		padding: 0.1rem 0.3rem;
		border-radius: 4px;
	}

	:global(.dark) .oracal-code-hint {
		background: rgba(255, 255, 255, 0.1);
	}

	.border-link-toggle-wrap {
		margin-bottom: 0.75rem;
	}

	/* PRODUCTION SPEC BOX */
	.oracal-spec-summary {
		margin-top: 0.85rem;
		border: 1px dashed #00783f;
		border-radius: 10px;
		background: rgba(0, 120, 63, 0.04);
		padding: 0.75rem;
	}

	.spec-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.spec-title {
		font-size: 0.75rem;
		font-weight: 700;
		color: #00783f;
		text-transform: uppercase;
		letter-spacing: 0.03em;
	}

	.copy-spec-btn {
		padding: 0.3rem 0.65rem;
		font-size: 0.72rem;
		font-weight: 600;
		border-radius: 6px;
		border: 1px solid #00783f;
		background: var(--bg-primary);
		color: #00783f;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.copy-spec-btn:hover {
		background: #00783f;
		color: #ffffff;
	}

	.copy-spec-btn.is-copied {
		background: #00783f;
		color: #ffffff;
	}

	.spec-items {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.spec-row {
		display: flex;
		align-items: baseline;
		gap: 0.4rem;
		font-size: 0.76rem;
		flex-wrap: wrap;
	}

	.spec-tag {
		color: var(--text-secondary);
		min-width: 65px;
	}

	.spec-val {
		color: var(--text-primary);
		font-weight: 600;
	}

	.spec-hex {
		font-family: monospace;
		font-size: 0.7rem;
		color: var(--text-secondary);
		background: rgba(0, 0, 0, 0.05);
		padding: 0.1rem 0.3rem;
		border-radius: 4px;
	}

	:global(.dark) .spec-hex {
		background: rgba(255, 255, 255, 0.1);
	}
</style>
