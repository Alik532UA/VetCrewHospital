<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';
	import { readTokenFromUrl } from '#lib/utils/configToken.ts';
	import { parseSteleConfig, type SteleTextCase } from '#lib/data/directorySteleData.ts';
	import { STELE_TARGET_NAMES } from '#lib/data/steleStudio.ts';
	import ImportConfigModal from '#lib/components/brand/ImportConfigModal.svelte';
	import SteleToolbar from '#lib/components/brand/stele/SteleToolbar.svelte';
	import SteleControls from '#lib/components/brand/stele/SteleControls.svelte';
	import StelePalette from '#lib/components/brand/stele/StelePalette.svelte';
	import StelePreview from '#lib/components/brand/stele/StelePreview.svelte';

	interface Props {
		customSelectedColor?: string | null;
		textCase?: SteleTextCase;
		activeTargetName?: string;
	}

	let {
		customSelectedColor = $bindable(null),
		textCase = $bindable('titlecase'),
		activeTargetName = $bindable('')
	}: Props = $props();

	const design = new SteleDesign({
		get textCase() {
			return textCase;
		},
		set textCase(value) {
			textCase = value;
		},
		get customSelectedColor() {
			return customSelectedColor;
		},
		set customSelectedColor(value) {
			customSelectedColor = value;
		}
	});

	let isImportModalOpen = $state<boolean>(false);

	$effect(() => {
		const target = design.activeColorTarget;
		activeTargetName = target ? STELE_TARGET_NAMES[target][langStore.current] : '';
	});

	// Колір, вибраний у плаваючій палітрі BrandColorNav
	$effect(() => {
		if (customSelectedColor) design.applyExternalColor(customSelectedColor);
	});

	// Клік повз макет або Esc знімає виділення шару
	const KEEP_SELECTION = [
		'.brand-color-nav',
		'.oracal-flyout-popover',
		'.stage-switcher-box',
		'.bg-switch-group',
		'.stele-preview-stage'
	].join(', ');

	$effect(() => {
		const onDocClick = (e: MouseEvent) => {
			const target = e.target as Element | null;
			if (target && !target.closest(KEEP_SELECTION)) design.clearSelection();
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') design.clearSelection();
		};
		window.addEventListener('click', onDocClick);
		window.addEventListener('keydown', onKeyDown);
		return () => {
			window.removeEventListener('click', onDocClick);
			window.removeEventListener('keydown', onKeyDown);
		};
	});

	function importConfig(text: string): string | null {
		const result = parseSteleConfig(text);
		if (!result.success) return result.error;
		design.applyParsed(result.data);
		return null;
	}

	// Токен із посилання: ?stele=… або #door-signs?stele=…
	$effect(() => {
		const token = readTokenFromUrl(window.location, 'stele');
		if (token) importConfig(token);
	});
</script>

<div class="directory-stele-widget" id="directory-stele">
	<!-- CARD HEADER -->
	<div class="stele-header">
		<div class="stele-badge-group">
			<span class="stele-badge">STELE</span>
			<div class="stele-titles">
				<h3 class="stele-name-uk">
					{langStore.current === 'uk'
						? 'Комплексний навігаційний покажчик (Стела напрямків)'
						: 'Wayfinding Directory Stele'}
				</h3>
				<span class="stele-name-en">
					{langStore.current === 'uk'
						? 'Інтерактивний макет у фізичних міліметрах (мм) для вибору ширини, розмірів шрифту, іконок та ліній'
						: 'Interactive physical-scale mockup (mm) for customizing board width, icon and font sizes, dividers and spacing'}
				</span>
			</div>
		</div>

		<SteleToolbar {design} onimport={() => (isImportModalOpen = true)} />
	</div>

	<!-- TWO-COLUMN WORKSPACE: CONTROLS & LIVE STAGE -->
	<div class="stele-workspace">
		<!-- LEFT: INTERACTIVE PARAMETER CONTROLS -->
		<div class="stele-controls-sidebar">
			<SteleControls {design} />
			<StelePalette {design} />
		</div>

		<!-- RIGHT: LIVE PREVIEW STAGE WITH INTERACTIVE SVG -->
		<div class="stele-stage-column">
			<StelePreview {design} />
		</div>
	</div>

	<!-- IMPORT CONFIGURATION MODAL -->
	{#if isImportModalOpen}
		<ImportConfigModal
			titleId="import-modal-title"
			title={langStore.current === 'uk'
				? 'Завантажити параметри макета'
				: 'Load Mockup Configuration'}
			subtitle={langStore.current === 'uk'
				? 'Вставте текст повідомлення з кодом (VCH1:...) або URL-посилання'
				: 'Paste the message text containing the config code (VCH1:...) or URL'}
			placeholder={langStore.current === 'uk'
				? 'Вставте сюди текст від клієнта (наприклад: "Макет стели Vet Crew... Код: VCH1:eyJ2...")'
				: 'Paste client message or config token here...'}
			onimport={importConfig}
			onclose={() => (isImportModalOpen = false)}
		/>
	{/if}
</div>

<style>
	.directory-stele-widget {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		width: 100%;
		border-radius: 20px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		padding: 1.5rem;
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.05);
	}

	/* HEADER */
	.stele-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
		flex-wrap: wrap;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--border);
	}

	.stele-badge-group {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.stele-badge {
		font-size: 0.8rem;
		font-weight: 800;
		color: #13371b;
		background: #93c84a;
		padding: 0.35rem 0.7rem;
		border-radius: 8px;
		letter-spacing: 0.05em;
	}

	.stele-titles {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.stele-name-uk {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.stele-name-en {
		font-size: 0.85rem;
		color: var(--text-secondary);
	}

	/* WORKSPACE LAYOUT */
	.stele-workspace {
		display: grid;
		grid-template-columns: minmax(min(320px, 100%), 380px) 1fr;
		gap: 1.5rem;
		align-items: start;
	}

	@media (max-width: 960px) {
		.stele-workspace {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 720px) {
		.stele-header {
			flex-direction: column;
			align-items: stretch;
			gap: 1rem;
		}

		.stele-badge-group {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.5rem;
			width: 100%;
			min-width: 0;
		}

		.stele-titles {
			width: 100%;
			min-width: 0;
		}
	}

	/* CONTROLS SIDEBAR */
	.stele-controls-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	/* STAGE COLUMN */
	.stele-stage-column {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 100%;
		position: sticky;
		top: 1.5rem;
		align-self: start;
	}

	@media (max-width: 960px) {
		.stele-stage-column {
			position: static;
		}
	}
</style>
