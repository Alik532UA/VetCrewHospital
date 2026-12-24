<script lang="ts">
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { langStore } from '#lib/lang.svelte.ts';
	import { logService } from '#lib/services/logService.svelte.ts';
	import { QrDesign } from '#lib/controllers/qrDesign.svelte.ts';
	import { readTokenFromUrl } from '#lib/utils/configToken.ts';
	import { parseQrConfig } from '#lib/data/qrShowcase.ts';
	import { QR_FOREGROUND_FILES, extractSvgInner, type QrForegrounds } from '#lib/data/qrStudio.ts';
	import ImportConfigModal from '#lib/components/brand/ImportConfigModal.svelte';
	import QrToolbar from '#lib/components/brand/qr/QrToolbar.svelte';
	import QrShapeBar from '#lib/components/brand/qr/QrShapeBar.svelte';
	import QrTemplateCard from '#lib/components/brand/qr/QrTemplateCard.svelte';
	import QrServiceCard from '#lib/components/brand/qr/QrServiceCard.svelte';

	const design = new QrDesign();

	let isImportModalOpen = $state<boolean>(false);
	let foregrounds = $state.raw<QrForegrounds>({});

	async function loadForeground(file: string): Promise<string> {
		try {
			const res = await fetch(asset(`brand/qr/${file}` as AssetPath));
			if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
			return extractSvgInner(await res.text());
		} catch (err) {
			logService.warn('brand', 'Failed to fetch QR graphics', err);
			return '';
		}
	}

	$effect(() => {
		Promise.all(
			QR_FOREGROUND_FILES.map(async (file) => [file, await loadForeground(file)] as const)
		).then((entries) => (foregrounds = Object.fromEntries(entries)));
	});

	function importConfig(text: string): string | null {
		const result = parseQrConfig(text);
		if (!result.success) return result.error;
		design.applyParsed(result.data);
		return null;
	}

	// Токен із посилання: ?qr=… або #qr-codes?qr=…
	$effect(() => {
		const token = readTokenFromUrl(window.location, 'qr');
		if (token) importConfig(token);
	});
</script>

<div class="qr-showcase-widget">
	<!-- Top Controls Toolbar -->
	<QrToolbar {design} onimport={() => (isImportModalOpen = true)} />

	<!-- Master Shape & Rotation Toolbar (Visible when design.withBg is enabled) -->
	{#if design.withBg}
		<QrShapeBar {design} />
	{/if}

	<!-- 1. MASTER BACKGROUND TEMPLATE (Separated at the top) -->
	<QrTemplateCard {design} {foregrounds} />

	<!-- 2. FOUR SERVICE PLAQUES IN ONE ROW (Reorderable via arrows) -->
	<div class="services-block">
		<div class="services-header-row">
			<div class="services-title-wrap">
				<h3 class="services-heading">
					{langStore.current === 'uk' ? 'Таблички сервісів' : 'Service Plaques'}
				</h3>
				<span class="services-count-badge">
					4 {langStore.current === 'uk' ? 'макети' : 'mockups'}
				</span>
			</div>
			<span class="reorder-tip">
				{langStore.current === 'uk'
					? 'Змінюйте порядок табличок у ряду за допомогою стрілок [←] та [→]'
					: 'Reorder plaques in the row using the [←] and [→] arrow buttons'}
			</span>
		</div>

		<div class="qr-services-grid">
			{#each design.serviceOrder as id, idx (id)}
				<QrServiceCard {design} {id} index={idx} {foregrounds} />
			{/each}
		</div>
	</div>

	<!-- IMPORT CONFIGURATION MODAL -->
	{#if isImportModalOpen}
		<ImportConfigModal
			titleId="qr-import-modal-title"
			title={langStore.current === 'uk'
				? 'Завантажити параметри QR-навігації'
				: 'Load QR Signage Configuration'}
			subtitle={langStore.current === 'uk'
				? 'Вставте текст повідомлення з кодом (VQR1:...) або URL-посилання'
				: 'Paste message text containing config code (VQR1:...) or URL'}
			placeholder={langStore.current === 'uk'
				? 'Вставте сюди текст або код від клієнта (наприклад: "Конфігурація QR-навігації... Код: VQR1:eyJ2...")'
				: 'Paste client message or config token here...'}
			onimport={importConfig}
			onclose={() => (isImportModalOpen = false)}
		/>
	{/if}
</div>

<style>
	.qr-showcase-widget {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		width: 100%;
		max-width: 100%;
		min-width: 0;
		container-type: inline-size;
	}

	/* SERVICES SECTION & GRID */
	.services-block {
		display: flex;
		flex-direction: column;
		gap: 1.2rem;
	}

	.services-header-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.services-title-wrap {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.services-heading {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--fg-primary);
		letter-spacing: -0.01em;
	}

	.services-count-badge {
		font-size: 0.72rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		padding: 0.2rem 0.55rem;
		border-radius: 6px;
		background: rgba(89, 143, 58, 0.12);
		color: var(--brand-emerald);
	}

	:global(.dark) .services-count-badge {
		color: var(--brand-gold);
		background: rgba(255, 179, 39, 0.12);
	}

	.reorder-tip {
		font-size: 0.82rem;
		color: var(--fg-secondary);
	}

	/* 4 IN A ROW RESPONSIVE GRID */
	.qr-services-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.9rem;
	}

	/* RESPONSIVE LAYOUT BREAKPOINTS */
	@media (max-width: 860px) {
		.qr-services-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@container (max-width: 860px) {
		.qr-services-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.qr-services-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@container (max-width: 600px) {
		.qr-services-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
