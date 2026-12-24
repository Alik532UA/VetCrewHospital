<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import type { QrDesign } from '#lib/controllers/qrDesign.svelte.ts';
	import { CopyFeedback } from '#lib/utils/copyFeedback.svelte.ts';
	import IosToggle from '#lib/components/IosToggle.svelte';
	import OracalColorPicker from '#lib/components/brand/OracalColorPicker.svelte';
	import StageBgSwitcher from '#lib/components/brand/StageBgSwitcher.svelte';
	import { generateQrShareText, generateQrShareUrl } from '#lib/data/qrShowcase.ts';

	interface Props {
		design: QrDesign;
		onimport: () => void;
	}

	let { design, onimport }: Props = $props();

	const configCopy = new CopyFeedback('QR config');
	const linkCopy = new CopyFeedback('QR link');
</script>

<div class="showcase-toolbar">
	<div class="toolbar-left-group">
		<div class="mode-meta">
			<span class="mode-label">
				{langStore.current === 'uk' ? 'Формат макета:' : 'Signage Format:'}
			</span>
		</div>

		<div class="toggle-pill-wrap">
			<button
				type="button"
				class="pill-btn"
				class:is-active={design.withBg}
				onclick={() => (design.withBg = true)}
			>
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="currentColor"
					class="pill-icon"
					aria-hidden="true"
				>
					<rect x="4" y="2.5" width="16" height="19" rx="3.5"></rect>
				</svg>
				<span>
					{langStore.current === 'uk' ? 'З фірмовим контейнером' : 'With Background Plaque'}
				</span>
			</button>
			<button
				type="button"
				class="pill-btn"
				class:is-active={!design.withBg}
				onclick={() => (design.withBg = false)}
			>
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-dasharray="3.5 2.5"
					stroke-linecap="round"
					class="pill-icon"
					aria-hidden="true"
				>
					<rect x="4" y="2.5" width="16" height="19" rx="3.5"></rect>
				</svg>
				<span>
					{langStore.current === 'uk'
						? 'Чистий без фону (прозорий)'
						: 'Transparent (No Background)'}
				</span>
			</button>
		</div>
	</div>

	<!-- Quick Config Actions: Copy Config, Share Link, Load Config, Reset -->
	<div class="qr-quick-actions" role="toolbar" aria-label="Швидкі дії з конфігурацією QR-навігації">
		<button
			type="button"
			class="action-btn copy-config-btn"
			class:is-copied={configCopy.copied}
			onclick={() => configCopy.copy(generateQrShareText(design.config, design.token))}
			title={langStore.current === 'uk'
				? 'Скопіювати повну специфікацію та код конфігурації (VQR1:...)'
				: 'Copy full configuration spec and code token (VQR1:...)'}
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
			onclick={() => linkCopy.copy(generateQrShareUrl(design.token))}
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
				<line x1="12" y1="15" x2="12" y2="3"></line>
			</svg>
			<span>{langStore.current === 'uk' ? 'Завантажити конфіг' : 'Load Config'}</span>
		</button>

		<button
			type="button"
			class="action-btn reset-btn"
			onclick={() => design.reset()}
			title={langStore.current === 'uk'
				? 'Скинути до стандартних налаштувань госпіталю'
				: 'Reset to hospital defaults'}
		>
			<svg
				width="13"
				height="13"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true"
			>
				<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
				<path d="M3 3v5h5"></path>
			</svg>
			<span>{langStore.current === 'uk' ? 'Скинути' : 'Reset'}</span>
		</button>
	</div>

	<!-- Shared Foreground Color Control -->
	<div class="toolbar-right-group">
		<div class="shared-color-control">
			<OracalColorPicker
				selectedColor={design.sharedFgColor}
				onselect={(c) => (design.sharedFgColor = c)}
				label={langStore.current === 'uk'
					? 'Колір графіки та QR (спільний):'
					: 'Shared Graphics & QR Color:'}
				align="right"
			/>
			<IosToggle
				bind:checked={design.syncFgColors}
				label={langStore.current === 'uk' ? 'Єдиний колір' : 'Linked'}
				title={langStore.current === 'uk'
					? 'Синхронізувати колір графіки на всіх 4 табличках'
					: 'Sync graphics color across all 4 plaques'}
			/>
		</div>

		<StageBgSwitcher bind:current={design.stageTheme} />
	</div>
</div>

<style>
	/* TOP TOOLBAR */
	.showcase-toolbar {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.2rem;
		padding: 1.1rem 1.4rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		border-radius: 16px;
	}

	.showcase-toolbar:has(:global(.is-open)),
	.showcase-toolbar:has(:global(.picker-popover)),
	.showcase-toolbar:focus-within {
		z-index: 50;
	}

	.toolbar-left-group {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.toolbar-right-group {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		flex-wrap: wrap;
	}

	.mode-meta {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.mode-label {
		font-size: 0.82rem;
		font-weight: 700;
		color: var(--fg-primary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.toggle-pill-wrap {
		display: flex;
		gap: 3px;
		background: var(--studio-pill-track-bg, var(--bg-secondary));
		padding: 3px;
		border-radius: 10px;
		border: 1px solid var(--border);
	}

	.pill-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.48rem 0.9rem;
		border: 1px solid transparent;
		border-radius: 7px;
		background: transparent;
		color: var(--fg-secondary);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.pill-btn:hover:not(.is-active) {
		color: var(--fg-primary);
		background: var(--studio-pill-hover-bg, rgba(89, 143, 58, 0.08));
	}

	.pill-btn.is-active {
		background: var(--studio-pill-active-bg, #ffffff);
		color: var(--studio-pill-active-fg, #13371b);
		font-weight: 700;
		border-color: transparent;
		box-shadow: var(--studio-pill-active-shadow, 0 1px 3px rgba(0, 0, 0, 0.1));
	}

	.pill-icon {
		display: inline-block;
		vertical-align: middle;
		flex-shrink: 0;
		opacity: 0.75;
		transition: all 0.15s ease;
	}

	.pill-btn.is-active .pill-icon {
		color: var(--brand-emerald, #13371b);
		opacity: 1;
	}

	:global(.dark) .pill-btn.is-active .pill-icon {
		color: var(--brand-gold, #ffb327);
	}

	/* QUICK CONFIG ACTIONS */
	.qr-quick-actions {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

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

	.action-btn.copy-config-btn {
		background: rgba(89, 143, 58, 0.08);
		border-color: rgba(89, 143, 58, 0.28);
		color: var(--brand-emerald, #13371b);
	}

	:global(.dark) .action-btn.copy-config-btn {
		background: rgba(147, 200, 74, 0.12);
		border-color: rgba(147, 200, 74, 0.35);
		color: #93c84a;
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

	.action-btn.reset-btn {
		color: var(--fg-secondary);
	}

	.action-btn.reset-btn:hover {
		color: #e02424;
		border-color: rgba(224, 36, 36, 0.4);
		background: rgba(224, 36, 36, 0.08);
	}

	/* Shared Color Control */
	.shared-color-control {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	@media (max-width: 820px) {
		.showcase-toolbar {
			flex-direction: column;
			align-items: stretch;
		}

		.toolbar-left-group,
		.toolbar-right-group {
			justify-content: space-between;
		}

		.qr-quick-actions {
			justify-content: flex-start;
			width: 100%;
		}
	}

	@container (max-width: 820px) {
		.showcase-toolbar {
			flex-direction: column;
			align-items: stretch;
		}

		.toolbar-left-group,
		.toolbar-right-group {
			justify-content: space-between;
		}

		.qr-quick-actions {
			justify-content: flex-start;
			width: 100%;
		}
	}

	@media (max-width: 600px) {
		.toggle-pill-wrap {
			width: 100%;
		}

		.pill-btn {
			flex: 1;
			justify-content: center;
		}

		.toolbar-right-group {
			flex-direction: column;
			align-items: stretch;
		}

		.shared-color-control {
			justify-content: space-between;
		}

		.qr-quick-actions {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.4rem;
		}

		.action-btn {
			width: 100%;
			justify-content: center;
		}
	}

	@container (max-width: 600px) {
		.toggle-pill-wrap {
			width: 100%;
		}

		.pill-btn {
			flex: 1;
			justify-content: center;
		}

		.toolbar-right-group {
			flex-direction: column;
			align-items: stretch;
		}

		.shared-color-control {
			justify-content: space-between;
		}

		.qr-quick-actions {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.4rem;
		}

		.action-btn {
			width: 100%;
			justify-content: center;
		}
	}
</style>
