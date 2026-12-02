<script lang="ts" generics="T extends SectionTocItem">
	import { browser } from '$app/env';
	import type { Snippet } from 'svelte';
	import { langStore } from '#lib/lang.svelte.ts';
	import { themeStore } from '#lib/theme.svelte.ts';
	import { zoomStore, MIN_ZOOM, MAX_ZOOM } from '#lib/zoom.svelte.ts';

	export interface SectionTocItem {
		id: string;
		num: string;
		titleUk: string;
		titleEn: string;
	}

	interface Props<Item extends SectionTocItem> {
		sections: readonly Item[];
		activeId?: string;
		navLabelUk: string;
		navLabelEn: string;
		layoutSelector?: string;
		icon: Snippet<[Item]>;
	}

	let {
		sections,
		activeId = $bindable(''),
		navLabelUk,
		navLabelEn,
		layoutSelector = '.brandbook-layout',
		icon
	}: Props<T> = $props();

	let host = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!browser) return;

		const targets = sections
			.map((s) => document.getElementById(s.id))
			.filter((el): el is HTMLElement => el !== null);

		if (targets.length === 0) return;

		const sync = () => {
			const line = window.innerHeight * 0.35;
			let current = targets[0];
			for (const t of targets) {
				if (t.getBoundingClientRect().top > line) break;
				current = t;
			}
			if (current) {
				activeId = current.id;
			}
		};

		let queued = false;
		const onScroll = () => {
			if (queued) return;
			queued = true;
			requestAnimationFrame(() => {
				sync();
				queued = false;
			});
		};

		sync();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	$effect(() => {
		if (!browser || !host || window.innerWidth > 900) return;
		if (activeId) {
			const activeBtn = host.querySelector('.toc-btn.is-active') as HTMLElement | null;
			if (activeBtn) {
				activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
			}
		}
	});

	$effect(() => {
		if (!browser) return;
		const updateLeft = () => {
			if (window.innerWidth <= 900) {
				host?.style.removeProperty('--brand-toc-left');
				return;
			}
			const layout = document.querySelector(layoutSelector);
			if (layout) {
				const rect = layout.getBoundingClientRect();
				host?.style.setProperty('--brand-toc-left', `${rect.left}px`);
			}
		};

		updateLeft();
		window.addEventListener('resize', updateLeft, { passive: true });
		return () => {
			window.removeEventListener('resize', updateLeft);
		};
	});

	function scrollToSection(e: MouseEvent, id: string) {
		e.preventDefault();
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: 'smooth' });
			history.replaceState(null, '', '#' + id);
			activeId = id;
		}
	}
</script>

<nav
	class="brand-toc"
	bind:this={host}
	aria-label={langStore.current === 'uk' ? navLabelUk : navLabelEn}
>
	<div class="toc-list">
		{#each sections as s (s.id)}
			{@const name =
				langStore.current === 'uk' ? `${s.num}. ${s.titleUk}` : `${s.num}. ${s.titleEn}`}
			<a
				href="#{s.id}"
				class="toc-btn"
				class:is-active={activeId === s.id}
				aria-label={name}
				aria-current={activeId === s.id ? 'true' : undefined}
				onclick={(e) => scrollToSection(e, s.id)}
			>
				<span class="toc-icon-wrap">
					{@render icon(s)}
				</span>

				<span class="toc-tooltip" role="tooltip">
					<span class="tooltip-num">{s.num}</span>
					<span class="tooltip-text">{langStore.current === 'uk' ? s.titleUk : s.titleEn}</span>
				</span>
			</a>
		{/each}

		<div class="toc-divider" aria-hidden="true"></div>

		<!-- THEME TOGGLE BUTTON -->
		<button
			type="button"
			class="toc-btn toc-theme-btn"
			onclick={() => themeStore.toggle()}
			aria-label={themeStore.current === 'dark'
				? langStore.current === 'uk'
					? 'Увімкнути світлу тему'
					: 'Switch to Light Mode'
				: langStore.current === 'uk'
					? 'Увімкнути темну тему'
					: 'Switch to Dark Mode'}
		>
			<span class="toc-icon-wrap">
				{#if themeStore.current === 'dark'}
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4"></circle>
						<path
							d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
						></path>
					</svg>
				{:else}
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
					</svg>
				{/if}
			</span>

			<span class="toc-tooltip" role="tooltip">
				<span class="tooltip-text">
					{themeStore.current === 'dark'
						? langStore.current === 'uk'
							? 'Світла тема'
							: 'Light Mode'
						: langStore.current === 'uk'
							? 'Темна тема'
							: 'Dark Mode'}
				</span>
			</span>
		</button>

		<div class="toc-divider" aria-hidden="true"></div>

		<!-- ZOOM CONTROLS (ROW: - | RESET | +) -->
		<div
			class="toc-zoom-row"
			role="group"
			aria-label={langStore.current === 'uk' ? 'Масштаб сторінки' : 'Page Zoom'}
		>
			<button
				type="button"
				class="toc-mini-btn"
				onclick={() => zoomStore.zoomOut()}
				disabled={zoomStore.level <= MIN_ZOOM}
				aria-label={langStore.current === 'uk'
					? `Зменшити масштаб (${zoomStore.level}%)`
					: `Zoom Out (${zoomStore.level}%)`}
			>
				<svg
					width="10"
					height="10"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="3"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<line x1="4" y1="12" x2="20" y2="12"></line>
				</svg>

				<span class="toc-tooltip" role="tooltip">
					<span class="tooltip-num">{zoomStore.level}%</span>
					<span class="tooltip-text">
						{langStore.current === 'uk' ? 'Зменшити масштаб' : 'Zoom Out'}
					</span>
				</span>
			</button>

			<button
				type="button"
				class="toc-mini-btn"
				class:is-active-reset={zoomStore.level !== 100}
				onclick={() => zoomStore.reset()}
				disabled={zoomStore.level === 100}
				aria-label={langStore.current === 'uk'
					? `Скинути масштаб (${zoomStore.level}%)`
					: `Reset Zoom (${zoomStore.level}%)`}
			>
				<svg
					width="10"
					height="10"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.6"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>

					<path d="M3 3v5h5"></path>
				</svg>
				<span class="toc-tooltip" role="tooltip">
					<span class="tooltip-num">{zoomStore.level}%</span>
					<span class="tooltip-text">
						{langStore.current === 'uk'
							? 'Скинути за замовчуванням (100%)'
							: 'Reset to default (100%)'}
					</span>
				</span>
			</button>

			<button
				type="button"
				class="toc-mini-btn"
				onclick={() => zoomStore.zoomIn()}
				disabled={zoomStore.level >= MAX_ZOOM}
				aria-label={langStore.current === 'uk'
					? `Збільшити масштаб (${zoomStore.level}%)`
					: `Zoom In (${zoomStore.level}%)`}
			>
				<svg
					width="10"
					height="10"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="3"
					stroke-linecap="round"
					aria-hidden="true"
				>
					<line x1="12" y1="4" x2="12" y2="20"></line>
					<line x1="4" y1="12" x2="20" y2="12"></line>
				</svg>
				<span class="toc-tooltip" role="tooltip">
					<span class="tooltip-num">{zoomStore.level}%</span>
					<span class="tooltip-text">
						{langStore.current === 'uk' ? 'Збільшити масштаб' : 'Zoom In'}
					</span>
				</span>
			</button>
		</div>
	</div>
</nav>

<style>
	.brand-toc {
		position: fixed;
		left: var(--brand-toc-left, max(1.5rem, calc((100vw - 1280px) / 2)));
		top: 50%;
		transform: translateY(-50%);
		z-index: 100;
		max-height: calc(100dvh - 1.5rem);
		display: flex;
		flex-direction: column;
		justify-content: center;
		pointer-events: none;
	}

	.toc-list {
		pointer-events: auto;
		--toc-btn-size: clamp(26px, 4.3dvh, 42px);
		--toc-gap: clamp(2px, 0.5dvh, 6px);
		--toc-pad: clamp(4px, 0.6dvh, 8px);
		display: flex;
		flex-direction: column;
		gap: var(--toc-gap);
		background: var(--panel-bg);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		padding: var(--toc-pad);
		border-radius: calc(var(--toc-btn-size) * 0.4 + 4px);
		border: 1px solid var(--border);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
		width: fit-content;
		max-height: calc(100dvh - 1.5rem);
		overflow-y: auto;
		overflow-x: hidden;
		scrollbar-width: none;
		-ms-overflow-style: none;
	}

	.toc-list::-webkit-scrollbar {
		display: none;
	}

	.toc-btn {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: var(--toc-btn-size);
		height: var(--toc-btn-size);
		border-radius: calc(var(--toc-btn-size) * 0.26);
		background: var(--bg-secondary);
		border: 2px solid transparent;
		color: var(--fg-secondary);
		text-decoration: none;
		transition: all 0.2s ease;
		cursor: pointer;
		flex-shrink: 0;
	}

	.toc-btn:hover:not(:disabled) {
		transform: scale(1.06);
		color: var(--brand-leaf);
		border-color: var(--border-hover);
		background: var(--panel-bg);
		z-index: 10;
	}

	.toc-btn:disabled {
		opacity: 0.32;
		cursor: not-allowed;
		transform: none !important;
	}

	.toc-btn.is-active {
		border-color: var(--brand-leaf);
		box-shadow: 0 0 0 3px rgba(89, 143, 58, 0.25);
		background: var(--panel-bg);
		color: var(--brand-leaf);
	}

	.toc-icon-wrap {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}

	.toc-icon-wrap :global(svg) {
		width: calc(var(--toc-btn-size) * 0.48);
		height: calc(var(--toc-btn-size) * 0.48);
	}

	/* TOOLTIP */
	.toc-tooltip {
		position: absolute;
		left: calc(100% + 12px);
		top: 50%;
		transform: translateY(-50%) translateX(-6px);
		background: #13371b;
		color: #ffffff;
		padding: 0.35rem 0.75rem;
		border-radius: 8px;
		font-size: 0.8rem;
		font-weight: 700;
		white-space: nowrap;
		pointer-events: none;
		opacity: 0;
		visibility: hidden;
		transition: all 0.18s ease;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
		display: flex;
		align-items: center;
		gap: 0.45rem;
		z-index: 200;
	}

	:global([data-theme='dark']) .toc-tooltip,
	:global(.dark) .toc-tooltip {
		background: #182b1d;
		border: 1px solid rgba(255, 255, 255, 0.15);
		color: #f5f8f5;
	}

	.toc-tooltip::before {
		content: '';
		position: absolute;
		right: 100%;
		top: 50%;
		transform: translateY(-50%);
		border: 5px solid transparent;
		border-right-color: #13371b;
	}

	:global([data-theme='dark']) .toc-tooltip::before,
	:global(.dark) .toc-tooltip::before {
		border-right-color: #182b1d;
	}

	.tooltip-num {
		color: #ffb327;
		font-size: 0.74rem;
	}

	.toc-btn:hover .toc-tooltip,
	.toc-btn:focus-visible .toc-tooltip,
	.toc-mini-btn:hover .toc-tooltip,
	.toc-mini-btn:focus-visible .toc-tooltip {
		opacity: 1;
		visibility: visible;
		transform: translateY(-50%) translateX(0);
	}

	.toc-divider {
		height: 1px;
		width: 100%;
		background: var(--border);
		margin: 2px 0;
		flex-shrink: 0;
	}

	.toc-theme-btn {
		color: var(--fg-secondary);
	}

	.toc-theme-btn:hover {
		color: var(--brand-leaf);
	}

	:global([data-theme='dark']) .toc-theme-btn:hover,
	:global(.dark) .toc-theme-btn:hover {
		color: var(--brand-gold);
	}

	.toc-zoom-row {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
		gap: 2px;
		width: var(--toc-btn-size);
		height: clamp(20px, 2.8dvh, 26px);
		flex-shrink: 0;
	}

	.toc-mini-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		border-radius: 4px;
		background: var(--bg-secondary);
		border: 1px solid transparent;
		color: var(--fg-secondary);
		padding: 0;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.toc-mini-btn:hover:not(:disabled) {
		color: var(--brand-leaf);
		border-color: var(--border-hover);
		background: var(--panel-bg);
		z-index: 5;
	}

	.toc-mini-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.toc-mini-btn.is-active-reset {
		color: var(--brand-leaf);
		border-color: rgba(89, 143, 58, 0.4);
	}

	:global([data-theme='dark']) .toc-mini-btn.is-active-reset,
	:global(.dark) .toc-mini-btn.is-active-reset {
		color: var(--brand-gold);
		border-color: rgba(255, 179, 39, 0.4);
	}

	:global([data-theme='dark']) .toc-mini-btn:hover:not(:disabled),
	:global(.dark) .toc-mini-btn:hover:not(:disabled) {
		color: var(--brand-gold);
	}

	:global([data-theme='dark']) .toc-btn.is-active,
	:global(.dark) .toc-btn.is-active {
		border-color: var(--brand-gold);
		box-shadow: 0 0 0 3px rgba(255, 179, 39, 0.25);
		color: var(--brand-gold);
	}

	/* MOBILE DOCK */
	@media (max-width: 900px) {
		.brand-toc {
			position: fixed;
			top: auto;
			bottom: calc(max(0.6rem, env(safe-area-inset-bottom, 0.6rem)));
			left: 50%;
			transform: translateX(-50%);
			width: min(calc(100% - 1.2rem), 540px);
			max-width: 540px;
			max-height: none;
			z-index: 100;
			pointer-events: none;
		}

		.toc-list {
			pointer-events: auto;
			flex-direction: row;
			justify-content: flex-start;
			align-items: center;
			width: 100%;
			max-height: none;
			gap: 5px;
			padding: 0.35rem 0.5rem;
			border-radius: 16px;
			background: #ffffff;
			border: 1px solid var(--border);
			box-shadow: 0 10px 32px rgba(0, 0, 0, 0.28);
			overflow-x: auto;
			overflow-y: hidden;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;
		}

		:global([data-theme='dark']) .toc-list,
		:global(.dark) .toc-list {
			background: #0e1a11;
			border-color: rgba(255, 255, 255, 0.18);
			box-shadow: 0 10px 32px rgba(0, 0, 0, 0.7);
		}

		.toc-divider {
			width: 1px;
			height: 24px;
			align-self: center;
			margin: 0 2px;
			flex-shrink: 0;
		}

		.toc-btn {
			width: clamp(34px, 8vw, 38px);
			height: clamp(34px, 8vw, 38px);
			border-radius: 9px;
			flex-shrink: 0;
		}

		.toc-zoom-row {
			width: clamp(60px, 15vw, 76px);
			height: clamp(34px, 8vw, 38px);
			gap: 3px;
		}

		.toc-mini-btn {
			border-radius: 6px;
		}

		.toc-mini-btn svg {
			width: 13px;
			height: 13px;
		}

		.toc-icon-wrap :global(svg) {
			width: 18px;
			height: 18px;
		}

		.toc-tooltip {
			display: none;
		}
	}
</style>
