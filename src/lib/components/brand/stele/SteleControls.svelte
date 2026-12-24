<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';
	import SteleSlider from '#lib/components/brand/stele/SteleSlider.svelte';
	import { STELE_ARROW_SHORTCUTS } from '#lib/data/steleStudio.ts';

	let { design }: { design: SteleDesign } = $props();
</script>

<!-- 1. Width & Presets -->
<div class="control-card">
	<div class="card-title-row">
		<span class="card-section-title">
			{langStore.current === 'uk' ? '1. Ширина фону (Стели)' : '1. Board Width'}
		</span>
		<span class="val-pill highlight">{design.width} мм</span>
	</div>

	<div class="preset-buttons-row">
		<button
			type="button"
			class="preset-btn"
			class:is-active={design.width === 420}
			onclick={() => (design.width = 420)}
		>
			<strong>420 × 800 мм</strong>
			<span>{langStore.current === 'uk' ? 'Стандарт (як на фото)' : 'Standard'}</span>
		</button>

		<button
			type="button"
			class="preset-btn"
			class:is-active={design.width === 600}
			onclick={() => (design.width = 600)}
		>
			<strong>600 × 800 мм</strong>
			<span>{langStore.current === 'uk' ? 'Широкий покажчик' : 'Wide Board'}</span>
		</button>
	</div>

	<div class="slider-field">
		<div class="field-info">
			<label for="stele-width-slider">
				{langStore.current === 'uk' ? 'Плавне регулювання ширини:' : 'Width range:'}
			</label>
			<span class="field-range">350 — 750 мм</span>
		</div>
		<div class="range-with-input">
			<input
				id="stele-width-slider"
				type="range"
				min="350"
				max="750"
				step="5"
				bind:value={design.width}
				class="stele-slider"
				aria-label="Ширина стели в міліметрах"
			/>
			<div class="num-box">
				<input
					type="number"
					min="350"
					max="750"
					step="5"
					bind:value={design.width}
					class="num-input"
					aria-label="Ввести ширину"
				/>
				<span class="unit">мм</span>
			</div>
		</div>
	</div>
</div>

<!-- 2. Typography & Icon Sizing (Linked / Unlinked) -->
<div class="control-card">
	<div class="card-title-row">
		<span class="card-section-title">
			{langStore.current === 'uk' ? '2. Розмір іконок та шрифту' : '2. Icons & Typography'}
		</span>

		<button
			type="button"
			class="link-toggle-btn"
			class:is-linked={design.isSizeLinked}
			onclick={() => (design.isSizeLinked = !design.isSizeLinked)}
			title={langStore.current === 'uk'
				? design.isSizeLinked
					? "Розміри зв'язано (масштабуються разом). Натисніть, щоб налаштовувати окремо."
					: "Розміри роздільні. Натисніть, щоб зв'язати їх пропорційно."
				: design.isSizeLinked
					? 'Sizes are linked. Click to adjust independently.'
					: 'Sizes are independent. Click to link.'}
		>
			{#if design.isSizeLinked}
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					aria-hidden="true"
				>
					<path
						d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
					></path>
				</svg>
				<span>{langStore.current === 'uk' ? "Зв'язано" : 'Linked'}</span>
			{:else}
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
					<path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
				</svg>
				<span>{langStore.current === 'uk' ? 'Окремо' : 'Separate'}</span>
			{/if}
		</button>
	</div>

	<!-- Icon Size Slider -->
	<SteleSlider
		id="stele-icon-slider"
		label={langStore.current === 'uk' ? 'Розмір іконок:' : 'Icon Size:'}
		ariaLabel="Розмір іконок в міліметрах"
		min={28}
		max={65}
		step={1}
		bind:value={() => design.iconSize, (value) => design.setIconSize(value)}
	/>

	<!-- Font Size Slider -->
	<SteleSlider
		id="stele-font-slider"
		label={langStore.current === 'uk' ? 'Розмір шрифту:' : 'Font Size:'}
		ariaLabel="Розмір шрифту в міліметрах"
		min={14}
		max={34}
		step={1}
		bind:value={() => design.fontSize, (value) => design.setFontSize(value)}
	/>

	<!-- Text Case Toggle (UPPERCASE vs Titlecase) -->
	<div class="slider-field">
		<div class="field-info">
			<span class="field-label">
				{langStore.current === 'uk' ? 'Регістр тексту:' : 'Text Case:'}
			</span>
		</div>
		<div class="case-toggle-group">
			<button
				type="button"
				class="case-btn"
				class:is-active={design.textCase === 'uppercase'}
				onclick={() => (design.textCase = 'uppercase')}
			>
				<span class="case-badge">АА</span>
				<span>{langStore.current === 'uk' ? 'ВСІ ВЕЛИКІ' : 'UPPERCASE'}</span>
			</button>
			<button
				type="button"
				class="case-btn"
				class:is-active={design.textCase === 'titlecase'}
				onclick={() => (design.textCase = 'titlecase')}
			>
				<span class="case-badge">Аа</span>
				<span>{langStore.current === 'uk' ? 'Перша велика' : 'Title Case'}</span>
			</button>
		</div>
	</div>
</div>

<!-- 3. Outer Border (Frame) -->
<div class="control-card">
	<div class="card-title-row">
		<span class="card-section-title">
			{langStore.current === 'uk'
				? '3. Зовнішній бордер (Рамка покажчика)'
				: '3. Outer Border (Frame)'}
		</span>
		<span class="val-pill highlight">{design.borderThickness} мм</span>
	</div>

	<div class="border-preset-pills">
		<button
			type="button"
			class="preset-pill-btn"
			class:is-active={design.borderThickness === 7}
			onclick={() => (design.borderThickness = 7)}
		>
			<span>{langStore.current === 'uk' ? 'Товстий (7 мм)' : 'Thick (7 mm)'}</span>
		</button>
		<button
			type="button"
			class="preset-pill-btn"
			class:is-active={design.borderThickness === 10}
			onclick={() => (design.borderThickness = 10)}
		>
			<span>{langStore.current === 'uk' ? 'Масивний (10 мм)' : 'Heavy (10 mm)'}</span>
		</button>
		<button
			type="button"
			class="preset-pill-btn"
			class:is-active={design.borderThickness === 3}
			onclick={() => (design.borderThickness = 3)}
		>
			<span>{langStore.current === 'uk' ? 'Тонкий (3 мм)' : 'Thin (3 mm)'}</span>
		</button>
	</div>

	<!-- Border thickness slider -->
	<div class="slider-field">
		<div class="field-info">
			<label for="stele-border-thickness-slider">
				{langStore.current === 'uk' ? 'Товщина бордера:' : 'Border thickness:'}
			</label>
			<span class="val-pill">{design.borderThickness} мм</span>
		</div>
		<div class="range-with-input">
			<input
				id="stele-border-thickness-slider"
				type="range"
				min="2"
				max="18"
				step="0.5"
				bind:value={design.borderThickness}
				class="stele-slider"
				aria-label="Товщина зовнішнього бордера"
			/>
			<div class="num-box">
				<input
					type="number"
					min="2"
					max="18"
					step="0.5"
					bind:value={design.borderThickness}
					class="num-input"
					aria-label="Ввести товщину бордера"
				/>
				<span class="unit">мм</span>
			</div>
		</div>
	</div>

	<!-- Border offset slider -->
	<SteleSlider
		id="stele-border-offset-slider"
		label={langStore.current === 'uk' ? 'Відступ від краю (втяжка):' : 'Border inset:'}
		ariaLabel="Відступ бордера від зовнішнього краю"
		min={0}
		max={16}
		step={1}
		bind:value={design.borderOffset}
	/>
</div>

<!-- 4. Dividers & Spacing -->
<div class="control-card">
	<span class="card-section-title">
		{langStore.current === 'uk' ? '4. Лінії та відступи' : '4. Dividers & Spacing'}
	</span>

	<!-- Line thickness -->
	<SteleSlider
		id="stele-thickness-slider"
		label={langStore.current === 'uk' ? 'Товщина лінії:' : 'Line thickness:'}
		ariaLabel="Товщина лінії в міліметрах"
		min={1}
		max={6}
		step={0.5}
		bind:value={design.dividerThickness}
	/>

	<!-- Line insets from edges -->
	<SteleSlider
		id="stele-inset-slider"
		label={langStore.current === 'uk' ? 'Втяжка лінії з боків:' : 'Divider inset:'}
		ariaLabel="Втяжка лінії з боків"
		min={0}
		max={60}
		step={2}
		bind:value={design.dividerInset}
	/>

	<!-- Side padding -->
	<SteleSlider
		id="stele-side-padding-slider"
		label={langStore.current === 'uk' ? 'Боковий відступ:' : 'Side padding:'}
		ariaLabel="Боковий відступ"
		min={12}
		max={40}
		step={1}
		bind:value={design.sidePadding}
	/>
</div>

<!-- 5. Arrow Direction -->
<div class="control-card">
	<div class="card-title-row">
		<span class="card-section-title">
			{langStore.current === 'uk' ? '5. Напрямок стрілок' : '5. Arrow Direction'}
		</span>
		<span class="val-pill">{design.arrowAngle}°</span>
	</div>

	<div class="arrow-pills-row">
		{#each STELE_ARROW_SHORTCUTS as s (s.deg)}
			<button
				type="button"
				class="arrow-dir-btn"
				class:is-active={design.arrowAngle === s.deg}
				onclick={() => (design.arrowAngle = s.deg)}
				title="{langStore.current === 'uk' ? s.labelUk : s.labelEn} ({s.deg}°)"
			>
				<span class="arrow-sym">{s.icon}</span>
				<span class="arrow-label">{langStore.current === 'uk' ? s.labelUk : s.labelEn}</span>
			</button>
		{/each}
	</div>

	<div class="custom-arrow-slider-row">
		<input
			type="range"
			min="0"
			max="360"
			step="5"
			bind:value={design.arrowAngle}
			class="stele-slider"
			aria-label="Кут стрілки"
		/>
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

	.val-pill {
		font-size: 0.78rem;
		font-weight: 700;
		padding: 0.15rem 0.5rem;
		border-radius: 6px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		color: var(--text-primary);
	}

	.val-pill.highlight {
		background: rgba(89, 143, 58, 0.12);
		border-color: #598f3a;
		color: #598f3a;
	}

	:global(.dark) .val-pill.highlight {
		color: #93c84a;
		border-color: #93c84a;
	}

	/* PRESET BUTTONS */
	.preset-buttons-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
	}

	.preset-btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 0.65rem 0.5rem;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--text-primary);
		cursor: pointer;
		transition: all 0.15s ease;
		text-align: center;
	}

	.preset-btn strong {
		font-size: 0.88rem;
	}

	.preset-btn span {
		font-size: 0.7rem;
		color: var(--text-secondary);
		margin-top: 0.15rem;
	}

	.preset-btn:hover:not(.is-active) {
		border-color: var(--border-hover, rgba(89, 143, 58, 0.45));
		transform: translateY(-1px);
	}

	.preset-btn.is-active {
		border-color: var(--studio-choice-active-border, #598f3a);
		background: var(--panel-bg);
		box-shadow: var(--studio-choice-active-ring);
		font-weight: 700;
	}

	/* SLIDERS & FIELDS */
	.slider-field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field-info {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.8rem;
		color: var(--text-secondary);
	}

	.field-range {
		font-size: 0.75rem;
		opacity: 0.8;
	}

	.range-with-input {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.stele-slider {
		flex: 1;
		accent-color: #598f3a;
		height: 6px;
		border-radius: 3px;
		cursor: pointer;
	}

	.num-box {
		display: flex;
		align-items: center;
		gap: 0.2rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 0.2rem 0.45rem;
	}

	.num-input {
		width: 60px;
		border: none;
		background: transparent;
		font-size: 1rem;
		font-weight: 700;
		color: var(--text-primary);
		text-align: right;
		outline: none;
	}

	.unit {
		font-size: 0.75rem;
		color: var(--text-secondary);
	}

	/* LINK BUTTON */
	.link-toggle-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.55rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-secondary);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.link-toggle-btn.is-linked {
		background: rgba(89, 143, 58, 0.14);
		border-color: #598f3a;
		color: #13371b;
	}

	:global(.dark) .link-toggle-btn.is-linked {
		color: #93c84a;
		border-color: #93c84a;
	}

	/* TEXT CASE TOGGLE */
	.case-toggle-group {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3px;
		padding: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		border: 1px solid var(--border);
		border-radius: 10px;
	}

	.case-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.42rem 0.6rem;
		border-radius: 7px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--fg-secondary);
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.case-btn:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.case-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.case-badge {
		font-size: 0.72rem;
		font-weight: 800;
		padding: 0.1rem 0.35rem;
		border-radius: 4px;
		background: rgba(0, 0, 0, 0.06);
		color: inherit;
	}

	/* BORDER PRESET PILLS */
	.border-preset-pills {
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

	.preset-pill-btn {
		display: inline-flex;
		align-items: center;
		padding: 0.35rem 0.65rem;
		border-radius: 7px;
		border: 1px solid transparent;
		background: transparent;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--fg-secondary);
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.preset-pill-btn:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.preset-pill-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	/* ARROW CONTROLS */
	.arrow-pills-row {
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

	.arrow-dir-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.35rem 0.6rem;
		border-radius: 7px;
		border: 1px solid transparent;
		background: transparent;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--fg-secondary);
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.arrow-dir-btn:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.arrow-dir-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.arrow-sym {
		font-size: 1rem;
		line-height: 1;
	}
</style>
