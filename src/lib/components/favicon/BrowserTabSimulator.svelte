<script lang="ts">
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { langStore } from '#lib/lang.svelte.ts';
	import FaviconSvg from '#lib/components/favicon/FaviconSvg.svelte';
	import type {
		ContainerShape,
		FaviconMarkMode,
		FaviconProjectMeta,
		MicroBadgeId,
		PawRenderStyle,
		ProjectColors,
		SiteMarkId
	} from '#lib/data/faviconShowcase.ts';

	interface Props {
		projects: readonly FaviconProjectMeta[];
		projectColors: Record<string, ProjectColors>;
		projectBadges?: Record<string, MicroBadgeId>;
		projectMarks?: Record<string, SiteMarkId>;
		markMode?: FaviconMarkMode;
		style: PawRenderStyle;
		shape: ContainerShape;
		useBadges: boolean;
		selectedProjectId?: string;
		onSelectProject?: (id: string) => void;
	}

	let {
		projects,
		projectColors,
		projectBadges = {},
		projectMarks = {},
		markMode = 'paw',
		style,
		shape,
		useBadges,
		selectedProjectId = 'vet-crew-hospital',
		onSelectProject
	}: Props = $props();

	function getColors(id: string): ProjectColors {
		return (
			projectColors[id] ?? {
				bg: '#13371B',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#FFB327',
				badgeBg: '#FFB327',
				badgeFg: '#13371B'
			}
		);
	}

	function getBadge(p: FaviconProjectMeta): MicroBadgeId {
		if (!useBadges) return 'none';
		return projectBadges[p.id] ?? p.defaultBadge;
	}

	function getMark(p: FaviconProjectMeta): SiteMarkId {
		if (markMode === 'paw') return 'paw';
		return projectMarks[p.id] ?? p.defaultMark;
	}
</script>

<div class="tab-sim-wrap">
	<div class="sim-legend-row">
		<div class="sim-legend-pills">
			<span class="legend-chip legend-chip--current">
				{langStore.current === 'uk' ? 'Як зараз (Поточні)' : 'Current (As-Is)'}
			</span>
			<span class="legend-arrow" aria-hidden="true">vs</span>
			<span class="legend-chip legend-chip--proposed">
				{langStore.current === 'uk' ? 'Пропозиція (Нові)' : 'Proposed (New)'}
			</span>
		</div>
		<span class="sim-scale-note">
			{langStore.current === 'uk'
				? 'Пряме порівняння в реальному розмірі вкладки 16×16 px'
				: 'Direct side-by-side comparison at 16×16 px tab scale'}
		</span>
	</div>

	{#each ['light', 'dark'] as const as chromeTheme (chromeTheme)}
		<div
			class="browser-chrome"
			class:browser-chrome--light={chromeTheme === 'light'}
			class:browser-chrome--dark={chromeTheme === 'dark'}
		>
			<div class="chrome-top-meta">
				<span class="traffic-dots" aria-hidden="true">
					<i class="dot dot--r"></i><i class="dot dot--y"></i><i class="dot dot--g"></i>
				</span>
				<span class="chrome-label">
					{#if chromeTheme === 'light'}
						{langStore.current === 'uk'
							? 'Світлий браузер — Як зараз vs Пропозиція (16×16 px)'
							: 'Light Browser — Current vs Proposed (16×16 px)'}
					{:else}
						{langStore.current === 'uk'
							? 'Темний браузер — Як зараз vs Пропозиція (16×16 px)'
							: 'Dark Browser — Current vs Proposed (16×16 px)'}
					{/if}
				</span>
			</div>

			<div class="comparison-rows">
				<div class="comparison-row">
					<span class="row-tag row-tag--current">
						{langStore.current === 'uk' ? 'Як зараз' : 'Current'}
					</span>
					<div class="tab-strip">
						{#each projects as proj (proj.id)}
							{@const isSelected = selectedProjectId === proj.id}
							<button
								type="button"
								class="browser-tab"
								class:is-active={isSelected}
								onclick={() => onSelectProject?.(proj.id)}
								title={`${proj.domain} (${langStore.current === 'uk' ? 'поточна' : 'current'})`}
							>
								<span class="tab-icon-16">
									{#if proj.currentIconPath}
										<img
											src={asset(proj.currentIconPath.replace(/^\//, '') as AssetPath)}
											alt=""
											width="16"
											height="16"
										/>
									{:else}
										<span class="empty-16" aria-hidden="true">?</span>
									{/if}
								</span>
								<span class="tab-title">
									{langStore.current === 'uk' ? proj.tabTitleUk : proj.tabTitleEn}
								</span>
								<span class="tab-close" aria-hidden="true">×</span>
							</button>
						{/each}
					</div>
				</div>

				<div class="comparison-row comparison-row--proposed">
					<span class="row-tag row-tag--proposed">
						{langStore.current === 'uk' ? 'Пропозиція' : 'Proposed'}
					</span>
					<div class="tab-strip">
						{#each projects as proj (proj.id)}
							{@const isSelected = selectedProjectId === proj.id}
							<button
								type="button"
								class="browser-tab"
								class:is-active={isSelected}
								onclick={() => onSelectProject?.(proj.id)}
								title={`${proj.domain} (${langStore.current === 'uk' ? 'пропозиція' : 'proposed'})`}
							>
								<span class="tab-icon-16">
									<FaviconSvg
										{style}
										{shape}
										colors={getColors(proj.id)}
										badge={getBadge(proj)}
										mark={getMark(proj)}
										size={16}
										decorative
									/>
								</span>
								<span class="tab-title">
									{langStore.current === 'uk' ? proj.tabTitleUk : proj.tabTitleEn}
								</span>
								<span class="tab-close" aria-hidden="true">×</span>
							</button>
						{/each}
					</div>
				</div>
			</div>
		</div>
	{/each}

	<!-- MOBILE HOME SCREEN / PWA LAUNCHER PREVIEW (48px) -->
	<div class="mobile-dock-grid">
		{#each ['light', 'dark'] as const as wallTheme (wallTheme)}
			<div
				class="mobile-wallpaper"
				class:mobile-wallpaper--light={wallTheme === 'light'}
				class:mobile-wallpaper--dark={wallTheme === 'dark'}
			>
				<div class="mobile-caption">
					{#if wallTheme === 'light'}
						{langStore.current === 'uk'
							? 'Смартфон (Світлі шпалери, 48×48 px)'
							: 'Mobile Home Screen (Light, 48×48 px)'}
					{:else}
						{langStore.current === 'uk'
							? 'Смартфон (Темні шпалери, 48×48 px)'
							: 'Mobile Home Screen (Dark, 48×48 px)'}
					{/if}
				</div>

				<div class="mobile-compare-stack">
					<div class="mobile-subrow">
						<span class="mobile-subtag">
							{langStore.current === 'uk' ? 'Як зараз' : 'Current'}
						</span>
						<div class="app-icons-row">
							{#each projects as proj (proj.id)}
								<button
									type="button"
									class="app-shortcut"
									class:is-selected={selectedProjectId === proj.id}
									onclick={() => onSelectProject?.(proj.id)}
									title={proj.domain}
								>
									<span class="app-icon-box">
										{#if proj.currentIconPath}
											<img
												src={asset(proj.currentIconPath.replace(/^\//, '') as AssetPath)}
												alt=""
												width="40"
												height="40"
											/>
										{:else}
											<span class="empty-40" aria-hidden="true">?</span>
										{/if}
									</span>
									<span class="app-label">{proj.shortLabel}</span>
								</button>
							{/each}
						</div>
					</div>

					<div class="mobile-subrow mobile-subrow--proposed">
						<span class="mobile-subtag mobile-subtag--proposed">
							{langStore.current === 'uk' ? 'Пропозиція' : 'Proposed'}
						</span>
						<div class="app-icons-row">
							{#each projects as proj (proj.id)}
								<button
									type="button"
									class="app-shortcut"
									class:is-selected={selectedProjectId === proj.id}
									onclick={() => onSelectProject?.(proj.id)}
									title={proj.domain}
								>
									<span class="app-icon-box">
										<FaviconSvg
											{style}
											{shape}
											colors={getColors(proj.id)}
											badge={getBadge(proj)}
											mark={getMark(proj)}
											size={40}
											decorative
										/>
									</span>
									<span class="app-label">{proj.shortLabel}</span>
								</button>
							{/each}
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	.tab-sim-wrap {
		display: flex;
		flex-direction: column;
		gap: 1.05rem;
	}

	.sim-legend-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.sim-legend-pills {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.legend-chip {
		font-size: 0.76rem;
		font-weight: 800;
		padding: 0.28rem 0.7rem;
		border-radius: 999px;
	}

	.legend-chip--current {
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		color: var(--fg-secondary);
	}

	.legend-chip--proposed {
		background: var(--brand-emerald, #13371b);
		color: #ffffff;
	}

	:global([data-theme='dark']) .legend-chip--proposed {
		background: var(--brand-gold, #ffb327);
		color: #101e14;
	}

	.legend-arrow {
		font-size: 0.74rem;
		font-weight: 800;
		color: var(--fg-secondary);
		text-transform: uppercase;
	}

	.sim-scale-note {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--fg-secondary);
		font-family: monospace;
	}

	.browser-chrome {
		border-radius: 14px;
		overflow: hidden;
		border: 1px solid var(--border);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
	}

	.browser-chrome--light {
		background: #dfe3e8;
		color: #1f2937;
	}

	.browser-chrome--dark {
		background: #1b1c1f;
		color: #e5e7eb;
		border-color: rgba(255, 255, 255, 0.12);
	}

	.chrome-top-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.45rem 0.85rem 0.35rem;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.traffic-dots {
		display: inline-flex;
		gap: 5px;
	}

	.dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		display: inline-block;
	}

	.dot--r {
		background: #ff5f56;
	}
	.dot--y {
		background: #ffbd2e;
	}
	.dot--g {
		background: #27c93f;
	}

	.chrome-label {
		font-size: 0.72rem;
		font-weight: 700;
		opacity: 0.85;
		letter-spacing: 0.02em;
	}

	.comparison-rows {
		display: flex;
		flex-direction: column;
	}

	.comparison-row {
		display: grid;
		grid-template-columns: 92px minmax(0, 1fr);
		align-items: end;
		border-top: 1px solid rgba(0, 0, 0, 0.08);
	}

	.browser-chrome--dark .comparison-row {
		border-top-color: rgba(255, 255, 255, 0.09);
	}

	.comparison-row--proposed {
		background: rgba(89, 143, 58, 0.08);
	}

	.browser-chrome--dark .comparison-row--proposed {
		background: rgba(255, 179, 39, 0.06);
	}

	.row-tag {
		align-self: center;
		justify-self: start;
		margin-left: 0.7rem;
		font-size: 0.68rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.2rem 0.45rem;
		border-radius: 6px;
		white-space: nowrap;
	}

	.row-tag--current {
		background: rgba(0, 0, 0, 0.08);
		color: #374151;
	}

	.browser-chrome--dark .row-tag--current {
		background: rgba(255, 255, 255, 0.1);
		color: #d1d5db;
	}

	.row-tag--proposed {
		background: #13371b;
		color: #ffffff;
	}

	.browser-chrome--dark .row-tag--proposed {
		background: #ffb327;
		color: #101e14;
	}

	@media (max-width: 640px) {
		.comparison-row {
			grid-template-columns: minmax(0, 1fr);
		}

		.row-tag {
			margin: 0.4rem 0 0 0.55rem;
		}
	}

	.tab-strip {
		display: flex;
		align-items: flex-end;
		gap: 4px;
		padding: 0.35rem 0.5rem 0;
		overflow-x: auto;
		scrollbar-width: thin;
	}

	.browser-tab {
		display: flex;
		align-items: center;
		gap: 7px;
		min-width: 118px;
		max-width: 175px;
		flex: 1 1 0;
		padding: 0.48rem 0.58rem;
		border: none;
		border-radius: 9px 9px 0 0;
		cursor: pointer;
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
		font-size: 11.5px;
		font-weight: 500;
		text-align: left;
		transition: background 0.15s ease;
	}

	.browser-chrome--light .browser-tab {
		background: rgba(255, 255, 255, 0.42);
		color: #374151;
	}

	.browser-chrome--light .browser-tab:hover {
		background: rgba(255, 255, 255, 0.72);
	}

	.browser-chrome--light .browser-tab.is-active {
		background: #ffffff;
		color: #111827;
		font-weight: 700;
		box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.06);
	}

	.browser-chrome--dark .browser-tab {
		background: rgba(255, 255, 255, 0.06);
		color: #d1d5db;
	}

	.browser-chrome--dark .browser-tab:hover {
		background: rgba(255, 255, 255, 0.14);
	}

	.browser-chrome--dark .browser-tab.is-active {
		background: #323639;
		color: #ffffff;
		font-weight: 700;
	}

	.tab-icon-16 {
		width: 16px;
		height: 16px;
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.tab-icon-16 img {
		width: 16px;
		height: 16px;
		object-fit: contain;
		display: block;
	}

	.empty-16 {
		width: 16px;
		height: 16px;
		border-radius: 4px;
		border: 1px dashed currentColor;
		opacity: 0.6;
		font-size: 10px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-weight: 800;
	}

	.tab-title {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.tab-close {
		font-size: 13px;
		line-height: 1;
		opacity: 0.55;
	}

	.mobile-dock-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (max-width: 820px) {
		.mobile-dock-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.mobile-wallpaper {
		border-radius: 14px;
		padding: 0.9rem 1rem 1rem;
		border: 1px solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.mobile-wallpaper--light {
		background: linear-gradient(135deg, #e8f1eb 0%, #f7f9f7 100%);
		color: #111827;
	}

	.mobile-wallpaper--dark {
		background: linear-gradient(135deg, #0d1610 0%, #1a2420 100%);
		color: #f3f4f6;
		border-color: rgba(255, 255, 255, 0.12);
	}

	.mobile-caption {
		font-size: 0.74rem;
		font-weight: 800;
		opacity: 0.85;
	}

	.mobile-compare-stack {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.mobile-subrow {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.5rem 0.55rem;
		border-radius: 10px;
		background: rgba(0, 0, 0, 0.04);
	}

	.mobile-wallpaper--dark .mobile-subrow {
		background: rgba(255, 255, 255, 0.04);
	}

	.mobile-subrow--proposed {
		border: 1px solid rgba(89, 143, 58, 0.3);
		background: rgba(89, 143, 58, 0.08);
	}

	.mobile-wallpaper--dark .mobile-subrow--proposed {
		border-color: rgba(255, 179, 39, 0.3);
		background: rgba(255, 179, 39, 0.08);
	}

	.mobile-subtag {
		font-size: 0.65rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		opacity: 0.8;
	}

	.mobile-subtag--proposed {
		color: #13371b;
		opacity: 1;
	}

	.mobile-wallpaper--dark .mobile-subtag--proposed {
		color: #ffb327;
	}

	.app-icons-row {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
		gap: 0.35rem;
	}

	@media (max-width: 520px) {
		.app-icons-row {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}

	.app-shortcut {
		background: transparent;
		border: 1px solid transparent;
		border-radius: 8px;
		padding: 0.2rem 0.1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		cursor: pointer;
		color: inherit;
		transition: border-color 0.15s ease;
	}

	.app-shortcut.is-selected {
		border-color: rgba(89, 143, 58, 0.6);
	}

	.mobile-wallpaper--dark .app-shortcut.is-selected {
		border-color: rgba(255, 179, 39, 0.65);
	}

	.app-icon-box {
		width: 40px;
		height: 40px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.app-icon-box img {
		width: 40px;
		height: 40px;
		object-fit: contain;
	}

	.empty-40 {
		width: 40px;
		height: 40px;
		border-radius: 10px;
		border: 1.5px dashed currentColor;
		opacity: 0.45;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-weight: 800;
	}

	.app-label {
		font-size: 0.62rem;
		font-weight: 600;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		opacity: 0.9;
	}
</style>
