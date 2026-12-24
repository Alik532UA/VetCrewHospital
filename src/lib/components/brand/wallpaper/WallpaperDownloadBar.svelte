<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { WallpaperDesign } from '#lib/controllers/wallpaperDesign.svelte.ts';
	import { logService } from '#lib/services/logService.svelte.ts';
	import { downloadSvgAsPng, downloadSvgText } from '#lib/utils/exportPng.ts';

	let { design }: { design: WallpaperDesign } = $props();

	let isExporting = $state(false);
	let exportSuccess = $state(false);

	function downloadSvg() {
		downloadSvgText(design.svg, `${design.filename}.svg`);
	}

	async function downloadPng() {
		const { width, height } = design.dimensions;
		isExporting = true;
		exportSuccess = false;
		try {
			await downloadSvgAsPng(design.svg, `${design.filename}.png`, Math.max(width, height));
			exportSuccess = true;
			setTimeout(() => (exportSuccess = false), 3000);
		} catch (err) {
			logService.error('brand', 'Wallpaper export failed', err);
		} finally {
			isExporting = false;
		}
	}
</script>

<div class="download-action-bar">
	<div class="file-summary">
		<div class="summary-icon">
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
				<polyline points="7 10 12 15 17 10"></polyline>
				<line x1="12" x2="12" y1="15" y2="3"></line>
			</svg>
		</div>
		<div class="summary-meta">
			<span class="file-target-name">{design.filename}.png</span>
			<span class="file-dimensions-tag">
				{design.dimensions.label} • {design.device === 'pc' ? '16:9 Desktop' : '9:16 Mobile'} • {design.resolution.toUpperCase()}
			</span>
		</div>
	</div>

	<div class="action-buttons">
		<button
			type="button"
			class="export-btn btn-secondary"
			onclick={downloadSvg}
			title={langStore.current === 'uk'
				? 'Завантажити векторний файл SVG'
				: 'Download vector SVG file'}
		>
			<svg
				width="17"
				height="17"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>

				<polyline points="14 2 14 8 20 8"></polyline>
			</svg>
			<span>SVG (Вектор)</span>
		</button>

		<button
			type="button"
			class="export-btn btn-primary"
			disabled={isExporting}
			onclick={downloadPng}
		>
			{#if isExporting}
				<span class="spinner-dot"></span>
				<span>{langStore.current === 'uk' ? 'Генерація PNG...' : 'Rendering PNG...'}</span>
			{:else if exportSuccess}
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="3"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<polyline points="20 6 9 17 4 12"></polyline>
				</svg>
				<span>{langStore.current === 'uk' ? 'Завантажено!' : 'Downloaded!'}</span>
			{:else}
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
					<polyline points="7 10 12 15 17 10"></polyline>
					<line x1="12" x2="12" y1="15" y2="3"></line>
				</svg>
				<span>
					{langStore.current === 'uk'
						? `Завантажити PNG (${design.resolution.toUpperCase()})`
						: `Download PNG (${design.resolution.toUpperCase()})`}
				</span>
			{/if}
		</button>
	</div>
</div>

<style>
	/* DOWNLOAD ACTION BAR */
	.download-action-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 16px;
		padding: 1rem 1.25rem;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.file-summary {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.summary-icon {
		width: 40px;
		height: 40px;
		border-radius: 10px;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		color: var(--brand-leaf);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.summary-meta {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.file-target-name {
		font-size: 0.9rem;
		font-weight: 700;
		color: var(--fg);
		font-family: monospace;
	}

	.file-dimensions-tag {
		font-size: 0.75rem;
		color: var(--fg-secondary);
	}

	.action-buttons {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.export-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.65rem 1.2rem;
		border-radius: 10px;
		font-size: 0.88rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.btn-secondary {
		background: var(--panel-bg);
		border: 1px solid var(--border);
		color: var(--fg);
	}

	.btn-secondary:hover {
		border-color: var(--brand-leaf);
		color: var(--brand-leaf);
	}

	.btn-primary {
		background: var(--brand-leaf);
		border: 1px solid var(--brand-leaf);
		color: #ffffff;
		box-shadow: 0 4px 14px rgba(89, 143, 58, 0.35);
	}

	.btn-primary:hover:not(:disabled) {
		background: #4b7b31;
		transform: translateY(-1px);
		box-shadow: 0 6px 18px rgba(89, 143, 58, 0.45);
	}

	.btn-primary:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.spinner-dot {
		width: 14px;
		height: 14px;
		border: 2px solid #ffffff;
		border-top-color: transparent;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	/* RESPONSIVE */
	@media (max-width: 960px) {
		.download-action-bar {
			flex-direction: column;
			align-items: stretch;
		}

		.action-buttons {
			flex-direction: column;
		}

		.export-btn {
			justify-content: center;
			width: 100%;
		}
	}

	@container (max-width: 960px) {
		.download-action-bar {
			flex-direction: column;
			align-items: stretch;
		}

		.action-buttons {
			flex-direction: column;
		}

		.export-btn {
			justify-content: center;
			width: 100%;
		}
	}
</style>
