<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { SteleDesign } from '#lib/controllers/steleDesign.svelte.ts';
	import { logService } from '#lib/services/logService.svelte.ts';
	import { CopyFeedback } from '#lib/utils/copyFeedback.svelte.ts';
	import { downloadSvgAsPng, downloadSvgText } from '#lib/utils/exportPng.ts';
	import StageBgSwitcher from '#lib/components/brand/StageBgSwitcher.svelte';
	import {
		PNG_RESOLUTIONS,
		DEFAULT_PNG_RESOLUTION,
		type PngResolution
	} from '#lib/data/pngResolutions.ts';
	import {
		generateSteleShareText,
		generateSteleShareUrl,
		generateSteleSvg
	} from '#lib/data/directorySteleData.ts';

	interface Props {
		design: SteleDesign;
		onimport: () => void;
	}

	let { design, onimport }: Props = $props();

	const configCopy = new CopyFeedback('stele config');
	const linkCopy = new CopyFeedback('stele link');

	let currentResId = $state<string>('1080p');
	let currentResolution = $derived(
		PNG_RESOLUTIONS.find((r) => r.id === currentResId) ?? DEFAULT_PNG_RESOLUTION
	);
	let isPngMenuOpen = $state<boolean>(false);
	let isDownloading = $state<boolean>(false);
	const GLOBAL_PNG_EVENT = 'vetcrew:close-png-menus';

	function togglePngMenu(e: MouseEvent) {
		e.stopPropagation();
		if (!isPngMenuOpen) {
			window.dispatchEvent(new CustomEvent(GLOBAL_PNG_EVENT, { detail: { openId: 'stele-png' } }));
		}
		isPngMenuOpen = !isPngMenuOpen;
	}

	$effect(() => {
		const close = () => (isPngMenuOpen = false);
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') close();
		};
		const onGlobalClose = (e: Event) => {
			if ((e as CustomEvent<{ openId: string }>).detail?.openId !== 'stele-png') close();
		};

		window.addEventListener('click', close);
		window.addEventListener('keydown', onKeyDown);
		window.addEventListener(GLOBAL_PNG_EVENT, onGlobalClose);
		return () => {
			window.removeEventListener('click', close);
			window.removeEventListener('keydown', onKeyDown);
			window.removeEventListener(GLOBAL_PNG_EVENT, onGlobalClose);
		};
	});

	function downloadSvg() {
		try {
			downloadSvgText(
				generateSteleSvg(design.config),
				`VetCrew - Стела напрямків (${design.width}x${design.height}мм, Oracal ${design.bgOracal.code}+${design.fgOracal.code}).svg`
			);
		} catch (err) {
			logService.error('brand', 'Download Stele SVG failed', err);
		}
	}

	async function downloadPng(res: PngResolution) {
		isDownloading = true;
		isPngMenuOpen = false;
		try {
			const filename = `VetCrew - Стела напрямків (${design.width}x${design.height}мм, ${res.label}).png`;
			await downloadSvgAsPng(generateSteleSvg(design.config), filename, res.px);
		} catch (err) {
			logService.error('brand', 'Download Stele PNG failed', err);
		} finally {
			isDownloading = false;
		}
	}
</script>

<div class="stele-top-actions">
	<button
		type="button"
		class="action-btn svg-btn"
		onclick={downloadSvg}
		title={langStore.current === 'uk' ? 'Завантажити векторний SVG у мм' : 'Download vector SVG'}
	>
		<svg
			width="14"
			height="14"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			aria-hidden="true"
		>
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
			<polyline points="7 10 12 15 17 10"></polyline>
			<line x1="12" y1="15" x2="12" y2="3"></line>
		</svg>
		<span>SVG ({design.width}×{design.height} мм)</span>
	</button>

	<div class="png-dropdown-wrap" class:is-open={isPngMenuOpen}>
		<button
			type="button"
			class="action-btn png-btn"
			onclick={togglePngMenu}
			disabled={isDownloading}
			aria-expanded={isPngMenuOpen}
			aria-haspopup="menu"
			title={langStore.current === 'uk' ? 'Завантажити растровий PNG' : 'Download raster PNG'}
		>
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true"
			>
				<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
				<polyline points="7 10 12 15 17 10"></polyline>
				<line x1="12" y1="15" x2="12" y2="3"></line>
			</svg>
			<span>{isDownloading ? '...' : `PNG (${currentResolution.label})`}</span>
			<svg
				width="10"
				height="10"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				class="chevron-icon"
				class:is-flipped={isPngMenuOpen}
				aria-hidden="true"
			>
				<polyline points="6 9 12 15 18 9"></polyline>
			</svg>
		</button>

		{#if isPngMenuOpen}
			<div
				class="png-menu-dropdown"
				role="menu"
				tabindex="-1"
				onclick={(e) => e.stopPropagation()}
				onkeydown={(e) => {
					if (e.key === 'Escape') isPngMenuOpen = false;
				}}
			>
				<div class="png-menu-header">
					<span>{langStore.current === 'uk' ? 'Роздільна здатність:' : 'Resolution:'}</span>
				</div>
				{#each PNG_RESOLUTIONS as res (res.id)}
					<button
						type="button"
						role="menuitem"
						class="png-menu-item"
						class:is-selected={res.id === currentResId}
						onclick={() => {
							currentResId = res.id;
							downloadPng(res);
						}}
					>
						<span class="res-badge">{res.label}</span>
						<span class="res-desc">
							{langStore.current === 'uk' ? res.descriptionUk : res.descriptionEn}
						</span>
						{#if res.id === currentResId}
							<svg
								width="12"
								height="12"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="3"
								class="check-icon"
								aria-hidden="true"
							>
								<polyline points="20 6 9 17 4 12"></polyline>
							</svg>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Share & Config Buttons -->
	<button
		type="button"
		class="action-btn copy-config-btn"
		class:is-copied={configCopy.copied}
		onclick={() => configCopy.copy(generateSteleShareText(design.config, design.token))}
		title={langStore.current === 'uk'
			? 'Скопіювати параметри та код конфігурації в буфер для відправки в месенджер'
			: 'Copy parameters & config code to clipboard'}
	>
		{#if configCopy.copied}
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				aria-hidden="true"
			>
				<polyline points="20 6 9 17 4 12"></polyline>
			</svg>
			<span>{langStore.current === 'uk' ? 'Скопійовано!' : 'Copied!'}</span>
		{:else}
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true"
			>
				<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
				<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
			</svg>
			<span>{langStore.current === 'uk' ? 'Скопіювати конфіг' : 'Copy Config'}</span>
		{/if}
	</button>

	<button
		type="button"
		class="action-btn share-link-btn"
		class:is-copied={linkCopy.copied}
		onclick={() => linkCopy.copy(generateSteleShareUrl(design.token))}
		title={langStore.current === 'uk'
			? 'Скопіювати пряме посилання на макет з цими параметрами'
			: 'Copy direct share link with current parameters'}
	>
		{#if linkCopy.copied}
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				aria-hidden="true"
			>
				<polyline points="20 6 9 17 4 12"></polyline>
			</svg>
			<span>{langStore.current === 'uk' ? 'Лінк скопійовано!' : 'Link copied!'}</span>
		{:else}
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true"
			>
				<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
				<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
			</svg>
			<span>{langStore.current === 'uk' ? 'Посилання' : 'Share Link'}</span>
		{/if}
	</button>

	<button
		type="button"
		class="action-btn import-btn"
		onclick={onimport}
		title={langStore.current === 'uk'
			? 'Вставити та завантажити код конфігурації клієнта'
			: 'Paste and load client configuration code'}
	>
		<svg
			width="14"
			height="14"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			aria-hidden="true"
		>
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
			<polyline points="17 8 12 3 7 8"></polyline>
			<line x1="12" y1="3" x2="12" y2="15"></line>
		</svg>
		<span>{langStore.current === 'uk' ? 'Завантажити конфіг' : 'Load Config'}</span>
	</button>

	<div class="stage-switcher-box">
		<StageBgSwitcher
			bind:current={() => design.stageTheme, (theme) => design.setStageTheme(theme)}
			mode="oracal"
		/>
	</div>
</div>

<style>
	/* TOP ACTIONS */
	.stele-top-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.55rem 1rem;
		font-size: 0.85rem;
		font-weight: 600;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg-primary);
		color: var(--text-primary);
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.action-btn:hover {
		background: var(--border);
		border-color: var(--text-secondary);
	}

	.action-btn.svg-btn {
		border-color: #598f3a;
		color: #13371b;
		background: rgba(89, 143, 58, 0.1);
	}

	:global(.dark) .action-btn.svg-btn {
		color: #93c84a;
		background: rgba(147, 200, 74, 0.12);
	}

	.action-btn.copy-config-btn,
	.action-btn.share-link-btn,
	.action-btn.import-btn {
		background: var(--bg-secondary);
	}

	.action-btn.is-copied {
		background: #00783f !important;
		border-color: #00783f !important;
		color: #ffffff !important;
	}

	:global(.dark) .action-btn.is-copied {
		background: #00783f !important;
		border-color: #00783f !important;
		color: #ffffff !important;
	}

	.action-btn.png-btn {
		position: relative;
	}

	.chevron-icon {
		transition: transform 0.2s ease;
	}

	.chevron-icon.is-flipped {
		transform: rotate(180deg);
	}

	/* PNG MENU DROPDOWN */
	.png-dropdown-wrap {
		position: relative;
	}

	.png-menu-dropdown {
		position: absolute;
		bottom: calc(100% + 8px);
		right: 0;
		min-width: 250px;
		background: #ffffff;
		border: 1px solid #c2d4bf;
		border-radius: 14px;
		padding: 0.5rem;
		box-shadow: 0 12px 36px rgba(0, 0, 0, 0.18);
		z-index: 1000;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	:global(.dark) .png-menu-dropdown {
		background: #1a291e;
		border-color: #2f4535;
		box-shadow: 0 12px 36px rgba(0, 0, 0, 0.4);
	}

	.png-menu-header {
		padding: 0.35rem 0.6rem;
		font-size: 0.75rem;
		font-weight: 800;
		color: #4c6352;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		border-bottom: 1px solid rgba(0, 0, 0, 0.06);
	}

	:global(.dark) .png-menu-header {
		color: #8fa896;
		border-bottom-color: rgba(255, 255, 255, 0.08);
	}

	.png-menu-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.45rem 0.6rem;
		border-radius: 8px;
		border: 1px solid transparent;
		background: transparent;
		color: var(--text-primary);
		font-size: 0.85rem;
		cursor: pointer;
		text-align: left;
		transition: background 0.15s ease;
	}

	.png-menu-item:hover {
		background: rgba(89, 143, 58, 0.1);
	}

	.png-menu-item.is-selected {
		background: rgba(89, 143, 58, 0.16);
		border-color: #598f3a;
		font-weight: 700;
	}

	.res-badge {
		font-size: 0.75rem;
		font-weight: 800;
		padding: 0.15rem 0.4rem;
		border-radius: 5px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
	}

	.res-desc {
		flex: 1;
		font-size: 0.8rem;
		color: var(--text-secondary);
	}

	.check-icon {
		color: #598f3a;
	}

	/* WORKSPACE LAYOUT */

	@media (max-width: 720px) {
		.stele-top-actions {
			width: 100%;
			flex-wrap: wrap;
			gap: 0.5rem;
		}

		.action-btn {
			flex: 1 1 auto;
			min-width: 0;
			justify-content: center;
		}
	}
</style>
