<script lang="ts">
	import PngDownloadBtn from '#lib/components/brand/PngDownloadBtn.svelte';
	import { logService } from '#lib/services/logService.svelte.ts';
	import { downloadSvgAsPng, downloadSvgText, getStageBgColor } from '#lib/utils/exportPng.ts';
	import type { PngResolution } from '#lib/data/pngResolutions.ts';
	import { renderPlaqueSvg, type QrForegrounds, type QrPlaque } from '#lib/data/qrStudio.ts';
	import type { StageTheme } from '#lib/data/stageThemes.ts';

	interface Props {
		plaque: QrPlaque;
		foregrounds: QrForegrounds;
		stageTheme: StageTheme;
		filename: string;
		svgTitle?: string;
		align?: 'left' | 'right';
	}

	let { plaque, foregrounds, stageTheme, filename, svgTitle, align }: Props = $props();

	let isExporting = $state(false);
	/** Прозора табличка зберігається разом із вибраним тлом прев'ю. */
	let stageBg = $derived(plaque.showBg ? undefined : getStageBgColor(stageTheme));

	function downloadSvg() {
		downloadSvgText(renderPlaqueSvg(plaque, foregrounds), `${filename}.svg`, stageBg);
	}

	async function downloadPng(res: PngResolution) {
		isExporting = true;
		try {
			const svg = renderPlaqueSvg(plaque, foregrounds);
			await downloadSvgAsPng(svg, `${filename}-${res.label}.png`, res.px, stageBg);
		} catch (err) {
			logService.error('brand', 'PNG export error', err);
		} finally {
			isExporting = false;
		}
	}
</script>

<button type="button" class="download-qr-btn svg-btn" onclick={downloadSvg} title={svgTitle}>
	<svg
		width="13"
		height="13"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
	>
		<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
		<polyline points="7 10 12 15 17 10"></polyline>
		<line x1="12" y1="15" x2="12" y2="3"></line>
	</svg>
	<span>SVG</span>
</button>

<PngDownloadBtn
	onselect={downloadPng}
	isDownloading={isExporting}
	btnClass="download-qr-btn"
	size="compact"
	{align}
/>

<style>
	.download-qr-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		padding: 0.48rem 0.5rem;
		border-radius: 8px;
		font-size: 0.74rem;
		font-weight: 700;
		text-decoration: none;
		cursor: pointer;
		transition: all 0.18s ease;
		text-align: center;
		white-space: nowrap;
		background: rgba(19, 55, 27, 0.08);
		border: 1px solid rgba(19, 55, 27, 0.22);
		color: var(--brand-emerald, #13371b);
	}

	.download-qr-btn:hover:not(:disabled) {
		background: var(--brand-emerald, #13371b);
		border-color: var(--brand-emerald, #13371b);
		color: #ffffff;
		transform: translateY(-1px);
		box-shadow: 0 4px 12px rgba(19, 55, 27, 0.25);
	}

	:global([data-theme='dark']) .download-qr-btn,
	:global(.dark) .download-qr-btn {
		background: rgba(255, 179, 39, 0.12);
		border: 1px solid rgba(255, 179, 39, 0.35);
		color: var(--brand-gold, #ffb327);
	}

	:global([data-theme='dark']) .download-qr-btn:hover:not(:disabled),
	:global(.dark) .download-qr-btn:hover:not(:disabled) {
		background: var(--brand-gold, #ffb327);
		border-color: var(--brand-gold, #ffb327);
		color: #101e14;
		box-shadow: 0 4px 14px rgba(255, 179, 39, 0.35);
	}
</style>
