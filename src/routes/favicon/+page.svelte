<script lang="ts">
	import '#lib/styles/studio-shell.css';
	import { asset, resolve } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { langStore } from '#lib/lang.svelte.ts';
	import { themeStore } from '#lib/theme.svelte.ts';
	import { downloadSvgAsPng, downloadSvgText } from '#lib/utils/exportPng.ts';
	import StageBgSwitcher, { type StageTheme } from '#lib/components/brand/StageBgSwitcher.svelte';
	import FaviconToc from '#lib/components/favicon/FaviconToc.svelte';
	import FaviconSvg from '#lib/components/favicon/FaviconSvg.svelte';
	import BrowserTabSimulator from '#lib/components/favicon/BrowserTabSimulator.svelte';
	import {
		BADGE_OPTIONS,
		CONTAINER_SHAPE_CHOICES,
		FAVICON_PRESETS,
		FAVICON_PROJECTS,
		MARK_MODE_CHOICES,
		PAW_STYLE_CHOICES,
		SITE_MARK_OPTIONS,
		buildClientShowcaseVariants,
		buildFaviconSvg,
		type ContainerShape,
		type FaviconMarkMode,
		type MicroBadgeId,
		type PawRenderStyle,
		type PresetId,
		type ProjectColors,
		type ShowcaseVariantTemplate,
		type SiteMarkId
	} from '#lib/data/faviconShowcase.ts';

	let activeSection = $state<string>('browser-tabs');
	let studioStage = $state<StageTheme>('checker');
	let activePresetId = $state<PresetId>('green-gold-icons');
	let activeStyle = $state<PawRenderStyle>('solid');
	let activeShape = $state<ContainerShape>('circle');
	let useBadges = $state<boolean>(false);
	let markMode = $state<FaviconMarkMode>('site-icon');

	function clonePresetColors(presetId: PresetId): Record<string, ProjectColors> {
		const preset = FAVICON_PRESETS.find((p) => p.id === presetId) ?? FAVICON_PRESETS[0]!;
		const copy: Record<string, ProjectColors> = {};
		for (const proj of FAVICON_PROJECTS) {
			const c = preset.colors[proj.id] ?? {
				bg: '#13371B',
				toes: '#FFFFFF',
				pad: '#FFFFFF',
				innerFill: '#FFB327',
				badgeBg: '#FFB327',
				badgeFg: '#13371B'
			};
			copy[proj.id] = { ...c };
		}
		return copy;
	}

	let projectColors = $state<Record<string, ProjectColors>>(clonePresetColors('green-gold-icons'));
	let projectBadges = $state<Record<string, MicroBadgeId>>(
		Object.fromEntries(FAVICON_PROJECTS.map((p) => [p.id, p.defaultBadge]))
	);
	let projectMarks = $state<Record<string, SiteMarkId>>(
		Object.fromEntries(FAVICON_PROJECTS.map((p) => [p.id, p.defaultMark]))
	);
	let matrixProjectId = $state<string>('vet-crew-hospital');
	let selectedTabProjectId = $state<string>('vet-crew-hospital');

	let activePreset = $derived(
		FAVICON_PRESETS.find((p) => p.id === activePresetId) ?? FAVICON_PRESETS[0]!
	);

	let matrixVariants = $derived(buildClientShowcaseVariants(matrixProjectId));

	let matrixProjectMeta = $derived(
		FAVICON_PROJECTS.find((p) => p.id === matrixProjectId) ?? FAVICON_PROJECTS[0]!
	);

	function applyPreset(presetId: PresetId) {
		const preset = FAVICON_PRESETS.find((p) => p.id === presetId) ?? FAVICON_PRESETS[0]!;
		activePresetId = preset.id;
		activeStyle = preset.recommendedStyle;
		activeShape = preset.recommendedShape;
		useBadges = preset.recommendedUseBadge;
		markMode = preset.recommendedMarkMode;
		projectColors = clonePresetColors(preset.id);
	}

	function getColorsFor(id: string): ProjectColors {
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

	function getBadgeFor(id: string): MicroBadgeId {
		if (!useBadges) return 'none';
		return projectBadges[id] ?? 'none';
	}

	function getMarkFor(id: string): SiteMarkId {
		if (markMode === 'paw') return 'paw';
		return projectMarks[id] ?? 'paw';
	}

	function updateColor(projectId: string, key: keyof ProjectColors, value: string) {
		const prev = getColorsFor(projectId);
		projectColors[projectId] = { ...prev, [key]: value };
	}

	function updateSiteIconColor(projectId: string, value: string) {
		const prev = getColorsFor(projectId);
		projectColors[projectId] = { ...prev, toes: value, pad: value };
	}

	function applyVariantToProject(variant: ShowcaseVariantTemplate) {
		activeStyle = variant.style;
		activeShape = variant.shape;
		useBadges = variant.useDefaultBadge;
		markMode = 'paw';
		projectColors[matrixProjectId] = { ...variant.colors };
	}

	function downloadProjectSvg(projectId: string, domain: string) {
		const svg = buildFaviconSvg(
			{
				style: activeStyle,
				shape: activeShape,
				colors: getColorsFor(projectId),
				badge: getBadgeFor(projectId),
				mark: getMarkFor(projectId)
			},
			`${domain} Favicon`
		);
		downloadSvgText(svg, `favicon-${projectId}.svg`);
	}

	async function downloadProjectPng(projectId: string, domain: string, px: number) {
		const svg = buildFaviconSvg(
			{
				style: activeStyle,
				shape: activeShape,
				colors: getColorsFor(projectId),
				badge: getBadgeFor(projectId),
				mark: getMarkFor(projectId)
			},
			`${domain} Favicon`
		);
		await downloadSvgAsPng(svg, `favicon-${projectId}-${px}px.png`, px);
	}

	function downloadVariantSvg(variant: ShowcaseVariantTemplate) {
		const badge = variant.useDefaultBadge ? matrixProjectMeta.defaultBadge : 'none';
		const svg = buildFaviconSvg(
			{
				style: variant.style,
				shape: variant.shape,
				colors: variant.colors,
				badge
			},
			`${matrixProjectMeta.domain} (${variant.id})`
		);
		downloadSvgText(svg, `favicon-${matrixProjectId}-${variant.id}.svg`);
	}

	async function downloadVariantPng(variant: ShowcaseVariantTemplate, px: number) {
		const badge = variant.useDefaultBadge ? matrixProjectMeta.defaultBadge : 'none';
		const svg = buildFaviconSvg(
			{
				style: variant.style,
				shape: variant.shape,
				colors: variant.colors,
				badge
			},
			`${matrixProjectMeta.domain} (${variant.id})`
		);
		await downloadSvgAsPng(svg, `favicon-${matrixProjectId}-${variant.id}-${px}px.png`, px);
	}

	function handleMatrixTabKeydown(e: KeyboardEvent, currentIndex: number) {
		const total = FAVICON_PROJECTS.length;
		let nextIndex = -1;
		if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % total;
		else if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + total) % total;
		else if (e.key === 'Home') nextIndex = 0;
		else if (e.key === 'End') nextIndex = total - 1;

		if (nextIndex === -1) return;
		e.preventDefault();
		const target = FAVICON_PROJECTS[nextIndex];
		if (!target) return;
		matrixProjectId = target.id;
		document.getElementById(`matrix-tab-${target.id}`)?.focus();
	}
</script>

<svelte:head>
	<title
		>{langStore.current === 'uk'
			? 'Студія Favicon екосистеми — Vet Crew Hospital'
			: 'Ecosystem Favicon Studio — Vet Crew Hospital'}</title
	>
	<meta name="robots" content="noindex, nofollow" />
	<meta
		name="description"
		content={langStore.current === 'uk'
			? 'Порівняння поточних і нових favicon усіх 7 сайтів Vet Crew у вкладках браузера (16×16 px) та на смартфоні.'
			: 'Side-by-side comparison of current vs unified Vet Crew favicons across all 7 sites in 16×16 px browser tabs and mobile screens.'}
	/>
</svelte:head>

<main id="main-content" tabindex="-1" class="brandbook-page favicon-page">
	<div class="brandbook-container">
		<!-- HEADER -->
		<header class="brandbook-header">
			<div class="top-nav-bar">
				<div class="top-nav-left">
					<a href={resolve('/')} class="back-link">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<line x1="19" y1="12" x2="5" y2="12"></line>
							<polyline points="12 19 5 12 12 5"></polyline>
						</svg>
						<span>{langStore.current === 'uk' ? 'На головну' : 'Back to Home'}</span>
					</a>

					<a href={resolve('brandbook')} class="back-link">
						<span>
							{langStore.current === 'uk' ? 'Брендбук' : 'BrandBook'}
						</span>
					</a>
				</div>

				<div class="header-actions">
					<button
						type="button"
						class="header-action-btn theme-switch-btn"
						onclick={() => themeStore.toggle()}
						aria-label={themeStore.current === 'dark'
							? langStore.current === 'uk'
								? 'Увімкнути світлу тему'
								: 'Switch to Light Mode'
							: langStore.current === 'uk'
								? 'Увімкнути темну тему'
								: 'Switch to Dark Mode'}
					>
						{#if themeStore.current === 'dark'}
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
								<circle cx="12" cy="12" r="4"></circle>
								<path
									d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
								></path>
							</svg>
							<span>{langStore.current === 'uk' ? 'Світла тема' : 'Light'}</span>
						{:else}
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
								<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
							</svg>
							<span>{langStore.current === 'uk' ? 'Темна тема' : 'Dark'}</span>
						{/if}
					</button>

					<button
						type="button"
						class="header-action-btn lang-switch-btn"
						onclick={() => langStore.toggle()}
						aria-label={langStore.current === 'uk'
							? 'Switch to English'
							: 'Перемкнути на українську'}
					>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="2" y1="12" x2="22" y2="12"></line>
							<path
								d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
							></path>
						</svg>
						<span>{langStore.current === 'uk' ? 'UA' : 'EN'}</span>
					</button>
				</div>
			</div>

			<div class="header-titles">
				<span class="header-badge">
					<span class="badge-dot"></span>
					<span>
						{langStore.current === 'uk'
							? 'Внутрішня дизайн-лабораторія • 7 проєктів екосистеми'
							: 'Internal Design Lab • 7 Ecosystem Projects'}
					</span>
				</span>
				<h1 class="main-title">
					{langStore.current === 'uk'
						? 'Уніфікація Favicon екосистеми Vet Crew'
						: 'Vet Crew Ecosystem Favicon Unification'}
				</h1>
				<p class="main-lead">
					{langStore.current === 'uk'
						? 'Наочне порівняння «Як зараз» і «Пропозиція» в реальних вкладках браузера (16×16 px) та на екрані смартфону — єдина лапа Vet Crew замість 3 несумісних стилів.'
						: 'Direct side-by-side comparison of Current vs Proposed favicons in live 16×16 px browser tabs and mobile home screens — one unified Vet Crew paw across all 7 sites.'}
				</p>
			</div>
		</header>

		<!-- 3-COLUMN LAYOUT -->
		<div class="brandbook-layout">
			<FaviconToc bind:activeId={activeSection} />

			<div class="brandbook-sections">
				<!-- SECTION 01: HERO SIDE-BY-SIDE TAB & MOBILE SIMULATOR -->
				<section class="guide-card" id="browser-tabs">
					<div class="card-head">
						<span class="step-num">01</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Симулятор вкладок браузера (16×16 px) та смартфону'
									: 'Live Browser Tab (16×16 px) & Mobile Launcher Simulator'}
							</h2>
							<p class="card-desc">
								{langStore.current === 'uk'
									? 'Згори — як іконки виглядають зараз (3 несумісні стилі, нечитабельний текст), знизу — нова пропозиція. Перемикайте пресети нижче і одразу порівнюйте результат.'
									: 'Top row shows existing icons (3 clashing styles), bottom row shows the unified proposal live. Switch presets below to compare immediately.'}
							</p>
						</div>
					</div>

					<!-- COMPACT CONTROLS RIGHT ABOVE THE SIMULATOR -->
					<div class="studio-toolbar">
						<div class="toolbar-block">
							<span class="toolbar-label">
								{langStore.current === 'uk'
									? 'Готові колірні концепції (натисніть для миттєвого порівняння):'
									: 'Color Concepts (click to compare immediately):'}
							</span>
							<div class="preset-pills">
								{#each FAVICON_PRESETS as preset (preset.id)}
									<button
										type="button"
										class="preset-pill"
										class:is-active={activePresetId === preset.id}
										onclick={() => applyPreset(preset.id)}
									>
										{langStore.current === 'uk' ? preset.nameUk : preset.nameEn}
									</button>
								{/each}
							</div>
							<p class="preset-desc">
								{langStore.current === 'uk' ? activePreset.descUk : activePreset.descEn}
							</p>
						</div>

						<div class="toolbar-controls-grid">
							<div class="control-group">
								<span class="toolbar-label">
									{langStore.current === 'uk' ? 'Головний знак' : 'Icon Subject'}
								</span>
								<div class="seg-group">
									{#each MARK_MODE_CHOICES as mc (mc.id)}
										<button
											type="button"
											class="seg-btn"
											class:is-active={markMode === mc.id}
											onclick={() => (markMode = mc.id)}
										>
											{langStore.current === 'uk' ? mc.labelUk : mc.labelEn}
										</button>
									{/each}
								</div>
							</div>

							{#if markMode === 'paw'}
								<div class="control-group">
									<span class="toolbar-label">
										{langStore.current === 'uk' ? 'Стиль лапи' : 'Paw Style'}
									</span>
									<div class="seg-group">
										{#each PAW_STYLE_CHOICES as sc (sc.id)}
											<button
												type="button"
												class="seg-btn"
												class:is-active={activeStyle === sc.id}
												onclick={() => (activeStyle = sc.id)}
											>
												{langStore.current === 'uk' ? sc.labelUk : sc.labelEn}
											</button>
										{/each}
									</div>
								</div>
							{:else}
								<div class="control-group">
									<span class="toolbar-label">
										{langStore.current === 'uk'
											? 'Варіанти Hospital та Emergency'
											: 'Hospital & Emergency Options'}
									</span>
									<div class="seg-group">
										<button
											type="button"
											class="seg-btn"
											class:is-active={projectMarks['vet-crew-hospital'] === 'medical-cross'}
											onclick={() => (projectMarks['vet-crew-hospital'] = 'medical-cross')}
										>
											{langStore.current === 'uk' ? 'Hospital: Хрест' : 'Hospital: Cross'}
										</button>
										<button
											type="button"
											class="seg-btn"
											class:is-active={projectMarks['vet-crew-hospital'] === 'stethoscope'}
											onclick={() => (projectMarks['vet-crew-hospital'] = 'stethoscope')}
										>
											{langStore.current === 'uk' ? 'Hospital: Стетоскоп' : 'Hospital: Stethoscope'}
										</button>
										<button
											type="button"
											class="seg-btn"
											class:is-active={projectMarks['vet-crew-emergency'] === 'emergency-siren'}
											onclick={() => (projectMarks['vet-crew-emergency'] = 'emergency-siren')}
										>
											{langStore.current === 'uk' ? 'Emergency: Маячок' : 'Emergency: Siren'}
										</button>
										<button
											type="button"
											class="seg-btn"
											class:is-active={projectMarks['vet-crew-emergency'] === 'emergency-bolt'}
											onclick={() => (projectMarks['vet-crew-emergency'] = 'emergency-bolt')}
										>
											{langStore.current === 'uk' ? 'Emergency: Блискавка' : 'Emergency: Bolt'}
										</button>
									</div>
								</div>
							{/if}

							<div class="control-group">
								<span class="toolbar-label">
									{langStore.current === 'uk' ? 'Фон і форма контейнера' : 'Background & Container'}
								</span>
								<div class="seg-group">
									{#each CONTAINER_SHAPE_CHOICES as sh (sh.id)}
										<button
											type="button"
											class="seg-btn"
											class:is-active={activeShape === sh.id}
											onclick={() => (activeShape = sh.id)}
										>
											{langStore.current === 'uk' ? sh.labelUk : sh.labelEn}
										</button>
									{/each}
								</div>
							</div>

							<div class="control-group">
								<span class="toolbar-label">
									{langStore.current === 'uk' ? 'Мікро-бейдж суббренду' : 'Sub-brand Micro-Badge'}
								</span>
								<div class="seg-group">
									<button
										type="button"
										class="seg-btn"
										class:is-active={!useBadges}
										onclick={() => (useBadges = false)}
									>
										{langStore.current === 'uk' ? 'Тільки колір' : 'Color Only'}
									</button>
									<button
										type="button"
										class="seg-btn"
										class:is-active={useBadges}
										onclick={() => (useBadges = true)}
									>
										{langStore.current === 'uk' ? 'Зі знаком у куті' : 'With Corner Badge'}
									</button>
								</div>
							</div>
						</div>
					</div>

					<BrowserTabSimulator
						projects={FAVICON_PROJECTS}
						{projectColors}
						{projectBadges}
						{projectMarks}
						{markMode}
						style={activeStyle}
						shape={activeShape}
						{useBadges}
						selectedProjectId={selectedTabProjectId}
						onSelectProject={(id) => {
							selectedTabProjectId = id;
							matrixProjectId = id;
						}}
					/>
				</section>

				<!-- SECTION 02: COLLECTION STUDIO & PER-SITE AUDIT + EXPORT -->
				<section class="guide-card" id="collection-studio">
					<div class="card-head card-head--with-action">
						<div class="card-head-title-wrap">
							<span class="step-num">02</span>
							<div>
								<h2 class="card-title">
									{langStore.current === 'uk'
										? 'Колекція 7 сайтів: аудит, кольори та експорт'
										: '7-Site Collection: Audit, Colors & Export'}
								</h2>
								<p class="card-desc">
									{langStore.current === 'uk'
										? 'Детальне порівняння «Було → Стало» для кожного домену, аудит поточного стану, точне налаштування кольорів і завантаження готових SVG / PNG.'
										: 'Detailed Before → After view per domain, current icon notes, fine-grained color controls, and production SVG / PNG export.'}
								</p>
							</div>
						</div>
						<StageBgSwitcher bind:current={studioStage} />
					</div>

					<div class="collection-grid">
						{#each FAVICON_PROJECTS as proj (proj.id)}
							{@const cols = getColorsFor(proj.id)}
							{@const badge = getBadgeFor(proj.id)}
							{@const mark = getMarkFor(proj.id)}
							<article class="project-studio-card" class:is-planned={proj.isPlanned}>
								<div class="project-card-header">
									<div class="proj-head-meta">
										<div class="proj-badges-row">
											<span class="domain-pill">{proj.domain}</span>
											{#if proj.isPlanned}
												<span class="status-pill--planned">
													{langStore.current === 'uk' ? 'У планах' : 'Planned'}
												</span>
											{/if}
										</div>
										<h3 class="proj-name">
											{langStore.current === 'uk' ? proj.nameUk : proj.nameEn}
										</h3>
									</div>
									<button
										type="button"
										class="inspect-matrix-btn"
										onclick={() => {
											matrixProjectId = proj.id;
											document
												.getElementById('variants-matrix')
												?.scrollIntoView({ behavior: 'smooth' });
										}}
									>
										{langStore.current === 'uk' ? '16 варіантів →' : '16 Variants →'}
									</button>
								</div>

								<!-- BEFORE -> AFTER STAGE -->
								<div class="compare-stage stage--{studioStage}">
									<div class="stage-half">
										<span class="stage-cap">
											{langStore.current === 'uk' ? 'Як зараз' : 'Current'}
										</span>
										<div class="stage-icon-wrap">
											{#if proj.currentIconPath}
												<img
													src={asset(proj.currentIconPath.replace(/^\//, '') as AssetPath)}
													alt="{proj.domain} current"
													width="52"
													height="52"
												/>
											{:else}
												<span class="planned-dot">—</span>
											{/if}
										</div>
									</div>

									<span class="stage-arrow" aria-hidden="true">→</span>

									<div class="stage-half stage-half--proposed">
										<span class="stage-cap">
											{langStore.current === 'uk' ? 'Пропозиція' : 'Proposed'}
										</span>
										<div class="stage-sizes-row">
											<FaviconSvg
												style={activeStyle}
												shape={activeShape}
												colors={cols}
												{badge}
												{mark}
												size={64}
												title="{proj.domain} 64px"
											/>
											<div class="small-sizes-col">
												<FaviconSvg
													style={activeStyle}
													shape={activeShape}
													colors={cols}
													{badge}
													{mark}
													size={32}
													decorative
												/>
												<FaviconSvg
													style={activeStyle}
													shape={activeShape}
													colors={cols}
													{badge}
													{mark}
													size={16}
													decorative
												/>
											</div>
										</div>
									</div>
								</div>

								<div class="audit-note-box">
									<span class="proj-dim">{proj.currentDimensions}</span>
									<p class="proj-note">
										{langStore.current === 'uk' ? proj.currentNoteUk : proj.currentNoteEn}
									</p>
								</div>

								<!-- LIVE COLOR PICKERS -->
								<div class="color-editors">
									{#if activeShape !== 'transparent' && activeShape !== 'ring'}
										<label class="color-chip-input">
											<input
												type="color"
												value={cols.bg}
												oninput={(e) => updateColor(proj.id, 'bg', e.currentTarget.value)}
											/>
											<span>{langStore.current === 'uk' ? 'Фон' : 'Bg'}</span>
											<code>{cols.bg}</code>
										</label>
									{/if}
									{#if mark === 'paw'}
										<label class="color-chip-input">
											<input
												type="color"
												value={cols.toes}
												oninput={(e) => updateColor(proj.id, 'toes', e.currentTarget.value)}
											/>
											<span>{langStore.current === 'uk' ? 'Пальці' : 'Toes'}</span>
											<code>{cols.toes}</code>
										</label>
										<label class="color-chip-input">
											<input
												type="color"
												value={cols.pad}
												oninput={(e) => updateColor(proj.id, 'pad', e.currentTarget.value)}
											/>
											<span>{langStore.current === 'uk' ? 'Подушка' : 'Pad'}</span>
											<code>{cols.pad}</code>
										</label>
										{#if activeStyle === 'duotone-inner'}
											<label class="color-chip-input">
												<input
													type="color"
													value={cols.innerFill}
													oninput={(e) => updateColor(proj.id, 'innerFill', e.currentTarget.value)}
												/>
												<span>{langStore.current === 'uk' ? 'Середина' : 'Inner'}</span>
												<code>{cols.innerFill}</code>
											</label>
										{/if}
									{:else}
										<label class="color-chip-input">
											<input
												type="color"
												value={cols.toes}
												oninput={(e) => updateSiteIconColor(proj.id, e.currentTarget.value)}
											/>
											<span>{langStore.current === 'uk' ? 'Іконка' : 'Icon'}</span>
											<code>{cols.toes}</code>
										</label>
									{/if}
									{#if markMode === 'site-icon'}
										<label class="color-chip-input color-chip-select">
											<span>{langStore.current === 'uk' ? 'Символ' : 'Mark'}</span>
											<select
												value={projectMarks[proj.id] ?? proj.defaultMark}
												onchange={(e) => {
													projectMarks[proj.id] = e.currentTarget.value as SiteMarkId;
												}}
											>
												{#each SITE_MARK_OPTIONS as opt (opt.id)}
													<option value={opt.id}>
														{langStore.current === 'uk' ? opt.labelUk : opt.labelEn}
													</option>
												{/each}
											</select>
										</label>
									{/if}
									{#if useBadges}
										<label class="color-chip-input">
											<input
												type="color"
												value={cols.badgeBg}
												oninput={(e) => updateColor(proj.id, 'badgeBg', e.currentTarget.value)}
											/>
											<span>{langStore.current === 'uk' ? 'Бейдж' : 'Badge'}</span>
											<code>{cols.badgeBg}</code>
										</label>
										<label class="color-chip-input color-chip-select">
											<span>{langStore.current === 'uk' ? 'Знак' : 'Glyph'}</span>
											<select
												value={projectBadges[proj.id] ?? proj.defaultBadge}
												onchange={(e) => {
													projectBadges[proj.id] = e.currentTarget.value as MicroBadgeId;
												}}
											>
												{#each BADGE_OPTIONS as bo (bo.id)}
													<option value={bo.id}>
														{langStore.current === 'uk' ? bo.labelUk : bo.labelEn}
													</option>
												{/each}
											</select>
										</label>
									{/if}
								</div>

								<!-- EXPORT ACTIONS -->
								<div class="export-row">
									<button
										type="button"
										class="dl-btn"
										onclick={() => downloadProjectSvg(proj.id, proj.domain)}
									>
										SVG
									</button>
									<button
										type="button"
										class="dl-btn"
										onclick={() => downloadProjectPng(proj.id, proj.domain, 180)}
										title="Apple Touch Icon (180×180)"
									>
										PNG 180
									</button>
									<button
										type="button"
										class="dl-btn"
										onclick={() => downloadProjectPng(proj.id, proj.domain, 512)}
										title="PWA Icon (512×512)"
									>
										PNG 512
									</button>
								</div>
							</article>
						{/each}
					</div>
				</section>

				<!-- SECTION 03: PAW ANATOMY + 16-VARIANT CLIENT MATRIX -->
				<section class="guide-card" id="variants-matrix">
					<div class="card-head">
						<span class="step-num">03</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Анатомія знака та 16 варіантів для обраного сайту'
									: 'Mark Anatomy & 16 Variants for Selected Site'}
							</h2>
							<p class="card-desc">
								{langStore.current === 'uk'
									? 'Єдина геометрія (4 пальці з VetCrew-transparent.svg + подушка Image-Trace.svg) у 3 техніках рендеру та 16 комбінаціях форм і контрасту. Клік по картці застосовує стиль у симулятор.'
									: 'Unified geometry (4 toes from VetCrew-transparent.svg + Image-Trace.svg pad) across 3 paw techniques and 16 combinations. Click any card to apply it.'}
							</p>
						</div>
					</div>

					<!-- ANATOMY FORMULA + 3 STYLE CARDS -->
					<div class="anatomy-row">
						<div class="anatomy-formula-box">
							<div class="formula-step">
								<span class="formula-tag">VetCrew-transparent.svg</span>
								<span class="formula-text">
									{langStore.current === 'uk'
										? '4 пальці (без мікротексту)'
										: '4 toes only (wordmark removed)'}
								</span>
							</div>
							<span class="formula-plus" aria-hidden="true">+</span>
							<div class="formula-step">
								<span class="formula-tag">Image-Trace.svg</span>
								<span class="formula-text">
									{langStore.current === 'uk'
										? 'Симетрична центральна подушка'
										: 'Balanced central paw pad'}
								</span>
							</div>
						</div>

						<div class="style-compare-grid">
							{#each PAW_STYLE_CHOICES as sc (sc.id)}
								{@const sampleColors = getColorsFor('vet-crew-hospital')}
								<button
									type="button"
									class="style-compare-card"
									class:is-selected={activeStyle === sc.id}
									onclick={() => (activeStyle = sc.id)}
								>
									<div class="style-compare-previews">
										<div class="preview-pair">
											<FaviconSvg
												style={sc.id}
												shape="transparent"
												colors={{
													...sampleColors,
													toes: themeStore.current === 'dark' ? '#FFB327' : '#13371B',
													pad: themeStore.current === 'dark' ? '#FFB327' : '#13371B',
													innerFill: themeStore.current === 'dark' ? '#598F3A' : '#FFB327'
												}}
												size={56}
												decorative
											/>
											<span class="size-tag">Transparent</span>
										</div>
										<div class="preview-pair">
											<FaviconSvg
												style={sc.id}
												shape="squircle"
												colors={sampleColors}
												size={56}
												decorative
											/>
											<span class="size-tag">56px</span>
										</div>
										<div class="preview-pair">
											<FaviconSvg
												style={sc.id}
												shape="squircle"
												colors={sampleColors}
												size={16}
												decorative
											/>
											<span class="size-tag">16px</span>
										</div>
									</div>
									<div class="style-compare-label">
										<span>{langStore.current === 'uk' ? sc.labelUk : sc.labelEn}</span>
										{#if sc.id === 'solid'}
											<span class="rec-badge">
												{langStore.current === 'uk' ? 'Найкраща на 16px' : 'Best at 16px'}
											</span>
										{:else if sc.id === 'outline'}
											<span class="rec-badge rec-badge--neutral">
												{langStore.current === 'uk' ? 'Оригінал автора' : 'Author Exact'}
											</span>
										{/if}
									</div>
								</button>
							{/each}
						</div>
					</div>

					<!-- ACCESSIBLE WAI-ARIA TABLIST -->
					<div
						class="matrix-site-tabs"
						role="tablist"
						aria-label={langStore.current === 'uk'
							? 'Вибір проєкту для матриці варіантів'
							: 'Select project for variant matrix'}
					>
						{#each FAVICON_PROJECTS as proj, idx (proj.id)}
							{@const isActive = matrixProjectId === proj.id}
							<button
								id="matrix-tab-{proj.id}"
								type="button"
								role="tab"
								aria-selected={isActive}
								aria-controls="matrix-tabpanel"
								tabindex={isActive ? 0 : -1}
								class="matrix-site-tab"
								class:is-active={isActive}
								onclick={() => (matrixProjectId = proj.id)}
								onkeydown={(e) => handleMatrixTabKeydown(e, idx)}
							>
								{proj.domain.replace('alik532ua.github.io/', '').replace('/', '')}
							</button>
						{/each}
					</div>

					<div
						id="matrix-tabpanel"
						role="tabpanel"
						aria-labelledby="matrix-tab-{matrixProjectId}"
						class="matrix-grid"
					>
						{#each matrixVariants as v (v.id)}
							{@const vBadge = v.useDefaultBadge ? matrixProjectMeta.defaultBadge : 'none'}
							<div class="matrix-card">
								<button
									type="button"
									class="matrix-preview-area"
									onclick={() => applyVariantToProject(v)}
									aria-label={`${langStore.current === 'uk' ? 'Застосувати' : 'Apply'}: ${langStore.current === 'uk' ? v.labelUk : v.labelEn}`}
									title={langStore.current === 'uk'
										? 'Натисніть, щоб застосувати цей варіант'
										: 'Click to apply this variant'}
								>
									<div class="matrix-dual-bg">
										<div class="bg-half bg-half--light">
											<FaviconSvg
												style={v.style}
												shape={v.shape}
												colors={v.colors}
												badge={vBadge}
												size={52}
												decorative
											/>
											<FaviconSvg
												style={v.style}
												shape={v.shape}
												colors={v.colors}
												badge={vBadge}
												size={16}
												decorative
											/>
										</div>
										<div class="bg-half bg-half--dark">
											<FaviconSvg
												style={v.style}
												shape={v.shape}
												colors={v.colors}
												badge={vBadge}
												size={52}
												decorative
											/>
											<FaviconSvg
												style={v.style}
												shape={v.shape}
												colors={v.colors}
												badge={vBadge}
												size={16}
												decorative
											/>
										</div>
									</div>
								</button>

								<div class="matrix-card-foot">
									<span class="matrix-label">
										{langStore.current === 'uk' ? v.labelUk : v.labelEn}
									</span>
									<div class="matrix-actions">
										<button
											type="button"
											class="dl-mini-btn"
											onclick={() => applyVariantToProject(v)}
										>
											{langStore.current === 'uk' ? 'Обрати' : 'Apply'}
										</button>

										<button type="button" class="dl-mini-btn" onclick={() => downloadVariantSvg(v)}>
											SVG
										</button>

										<button
											type="button"
											class="dl-mini-btn"
											onclick={() => downloadVariantPng(v, 512)}
										>
											PNG
										</button>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</section>

				<!-- SECTION 04: ROLLOUT CHECKLIST -->
				<section class="guide-card" id="rollout-checklist">
					<div class="card-head">
						<span class="step-num">04</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Технічний чекліст впровадження в репозиторіях'
									: 'Technical Rollout Checklist Across Repositories'}
							</h2>
							<p class="card-desc">
								{langStore.current === 'uk'
									? 'Після затвердження фінального варіанта кожному проєкту знадобиться однаковий технічний пакет іконок.'
									: 'Once the final visual direction is approved, each repository should receive the full icon bundle.'}
							</p>
						</div>
					</div>

					<div class="checklist-grid">
						<div class="check-item">
							<span class="check-code">static/favicon.svg</span>
							<p>
								{langStore.current === 'uk'
									? 'Компактний вектор 512×512 (< 4 КБ) без дрібного тексту. Єдина геометрія лапи Vet Crew.'
									: 'Compact 512×512 vector (< 4 KB) with no micro-text and unified Vet Crew paw geometry.'}
							</p>
						</div>
						<div class="check-item">
							<span class="check-code">apple-touch-icon.png (180×180)</span>
							<p>
								{langStore.current === 'uk'
									? 'Обов’язковий PNG для iOS Safari (зараз у Hospital та Main вказано .svg, який iPhone ігнорує).'
									: 'Required PNG for iOS Safari (Hospital & Main currently point apple-touch-icon to .svg, which iOS ignores).'}
							</p>
						</div>
						<div class="check-item">
							<span class="check-code">manifest.webmanifest (192 / 512 / maskable)</span>
							<p>
								{langStore.current === 'uk'
									? 'Растрові PNG-іконки для Android PWA та безпечна зона 80% (safe-zone) для maskable.'
									: 'Raster PNG icons for Android PWA installability plus 80% safe-zone padding for maskable icons.'}
							</p>
						</div>
					</div>
				</section>
			</div>
		</div>
	</div>
</main>

<style>
	.favicon-page .main-lead {
		max-width: 860px;
	}

	/* TOOLBAR */
	.studio-toolbar {
		display: flex;
		flex-direction: column;
		gap: 1.05rem;
		padding: 1.1rem;
		border-radius: 1.2rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
	}

	.toolbar-block {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.toolbar-label {
		font-size: 0.74rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--fg-secondary);
	}

	.preset-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.preset-pill {
		padding: 0.44rem 0.85rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--panel-bg);
		color: var(--fg-primary);
		font-size: 0.8rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.18s ease;
	}

	.preset-pill:hover {
		border-color: var(--border-hover);
	}

	.preset-pill.is-active {
		background: var(--brand-emerald, #13371b);
		border-color: var(--brand-emerald, #13371b);
		color: #ffffff;
	}

	:global([data-theme='dark']) .preset-pill.is-active {
		background: var(--brand-gold, #ffb327);
		border-color: var(--brand-gold, #ffb327);
		color: #101e14;
	}

	.preset-desc {
		font-size: 0.82rem;
		color: var(--fg-secondary);
		margin: 0;
	}

	.toolbar-controls-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
		gap: 0.9rem;
	}

	.control-group {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.seg-group {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.seg-btn {
		padding: 0.36rem 0.68rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--panel-bg);
		color: var(--fg-secondary);
		font-size: 0.76rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.seg-btn.is-active {
		background: rgba(89, 143, 58, 0.16);
		border-color: var(--brand-leaf);
		color: var(--fg-primary);
	}

	:global([data-theme='dark']) .seg-btn.is-active {
		background: rgba(255, 179, 39, 0.16);
		border-color: var(--brand-gold);
		color: var(--brand-gold);
	}

	/* SECTION 02: COLLECTION STUDIO */
	.collection-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
		gap: 1.15rem;
	}

	.project-studio-card {
		border-radius: 1.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		padding: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.project-studio-card.is-planned {
		border-style: dashed;
	}

	.project-card-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.proj-head-meta {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		min-width: 0;
	}

	.proj-badges-row {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-wrap: wrap;
	}

	.domain-pill {
		font-family: monospace;
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--brand-emerald, #13371b);
		background: rgba(89, 143, 58, 0.14);
		padding: 0.15rem 0.45rem;
		border-radius: 6px;
		width: fit-content;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	:global([data-theme='dark']) .domain-pill {
		color: var(--brand-gold);
		background: rgba(255, 179, 39, 0.14);
	}

	.status-pill--planned {
		font-size: 0.68rem;
		font-weight: 800;
		padding: 0.14rem 0.45rem;
		border-radius: 6px;
		background: rgba(245, 158, 11, 0.16);
		color: #92400e;
	}

	:global([data-theme='dark']) .status-pill--planned {
		color: #fcd34d;
	}

	.proj-name {
		font-size: 0.96rem;
		font-weight: 800;
		color: var(--fg-primary);
		margin: 0;
	}

	.inspect-matrix-btn {
		border: 1px solid var(--border);
		background: var(--panel-bg);
		color: var(--brand-emerald, #13371b);
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.28rem 0.6rem;
		border-radius: 8px;
		cursor: pointer;
		white-space: nowrap;
	}

	:global([data-theme='dark']) .inspect-matrix-btn {
		color: var(--brand-gold);
	}

	.compare-stage {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.9rem 1rem;
		border-radius: 14px;
		border: 1px solid var(--border);
		background: var(--panel-bg);
	}

	.stage-half {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
	}

	.stage-half--proposed {
		flex: 1;
	}

	.stage-cap {
		font-size: 0.66rem;
		font-weight: 800;
		text-transform: uppercase;
		opacity: 0.8;
	}

	.stage-icon-wrap {
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.stage-icon-wrap img {
		width: 52px;
		height: 52px;
		object-fit: contain;
	}

	.planned-dot {
		font-size: 1.25rem;
		opacity: 0.55;
	}

	.stage-arrow {
		font-size: 1.15rem;
		font-weight: 900;
		opacity: 0.65;
	}

	.stage-sizes-row {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}

	.small-sizes-col {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.4rem;
	}

	.audit-note-box {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.55rem 0.7rem;
		border-radius: 10px;
		background: var(--panel-bg);
		border: 1px solid var(--border);
	}

	.proj-dim {
		font-family: monospace;
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--fg-secondary);
	}

	.proj-note {
		font-size: 0.78rem;
		color: var(--fg-secondary);
		line-height: 1.42;
		margin: 0;
	}

	.color-editors {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.color-chip-input {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.45rem;
		border-radius: 8px;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--fg-secondary);
		cursor: pointer;
	}

	.color-chip-input input[type='color'] {
		width: 20px;
		height: 20px;
		padding: 0;
		border: none;
		background: transparent;
		cursor: pointer;
	}

	.color-chip-input code {
		font-size: 0.68rem;
		color: var(--fg-primary);
	}

	.color-chip-select select {
		background: transparent;
		border: none;
		color: var(--fg-primary);
		font-size: 0.72rem;
		font-weight: 700;
		cursor: pointer;
	}

	.export-row {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.45rem;
		margin-top: auto;
	}

	.dl-btn {
		padding: 0.45rem 0.5rem;
		border-radius: 8px;
		font-size: 0.74rem;
		font-weight: 700;
		cursor: pointer;
		background: rgba(19, 55, 27, 0.08);
		border: 1px solid rgba(19, 55, 27, 0.22);
		color: var(--brand-emerald, #13371b);
		transition: all 0.16s ease;
	}

	.dl-btn:hover {
		background: var(--brand-emerald, #13371b);
		color: #ffffff;
	}

	:global([data-theme='dark']) .dl-btn {
		background: rgba(255, 179, 39, 0.12);
		border-color: rgba(255, 179, 39, 0.35);
		color: var(--brand-gold);
	}

	:global([data-theme='dark']) .dl-btn:hover {
		background: var(--brand-gold);
		color: #101e14;
	}

	/* SECTION 03: ANATOMY + MATRIX */
	.anatomy-row {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.anatomy-formula-box {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		flex-wrap: wrap;
		padding: 0.85rem 1.1rem;
		border-radius: 14px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
	}

	.formula-step {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.formula-tag {
		font-family: monospace;
		font-size: 0.76rem;
		font-weight: 800;
		color: var(--brand-emerald, #13371b);
	}

	:global([data-theme='dark']) .formula-tag {
		color: var(--brand-gold);
	}

	.formula-text {
		font-size: 0.82rem;
		color: var(--fg-secondary);
	}

	.formula-plus {
		font-size: 1.25rem;
		font-weight: 900;
		color: var(--fg-secondary);
	}

	.style-compare-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.9rem;
	}

	@media (max-width: 780px) {
		.style-compare-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.style-compare-card {
		border-radius: 1.15rem;
		background: var(--bg-secondary);
		border: 2px solid var(--border);
		padding: 0.95rem 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		cursor: pointer;
		text-align: left;
		transition: all 0.2s ease;
	}

	.style-compare-card:hover {
		border-color: var(--border-hover);
		transform: translateY(-2px);
	}

	.style-compare-card.is-selected {
		border-color: var(--brand-leaf);
		background: var(--panel-bg);
		box-shadow: 0 8px 20px rgba(89, 143, 58, 0.16);
	}

	:global([data-theme='dark']) .style-compare-card.is-selected {
		border-color: var(--brand-gold);
		box-shadow: 0 8px 20px rgba(255, 179, 39, 0.18);
	}

	.style-compare-previews {
		display: flex;
		align-items: flex-end;
		justify-content: space-around;
		gap: 0.65rem;
		padding: 0.4rem 0;
	}

	.preview-pair {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
	}

	.size-tag {
		font-family: monospace;
		font-size: 0.68rem;
		font-weight: 700;
		color: var(--fg-secondary);
	}

	.style-compare-label {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.84rem;
		font-weight: 800;
		color: var(--fg-primary);
		flex-wrap: wrap;
	}

	.rec-badge {
		font-size: 0.68rem;
		font-weight: 800;
		padding: 0.16rem 0.5rem;
		border-radius: 999px;
		background: rgba(89, 143, 58, 0.16);
		color: var(--brand-emerald, #13371b);
	}

	:global([data-theme='dark']) .rec-badge {
		background: rgba(255, 179, 39, 0.2);
		color: var(--brand-gold);
	}

	.rec-badge--neutral {
		background: var(--panel-bg);
		color: var(--fg-secondary);
		border: 1px solid var(--border);
	}

	.matrix-site-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.matrix-site-tab {
		padding: 0.42rem 0.8rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--fg-secondary);
		font-family: monospace;
		font-size: 0.76rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.matrix-site-tab.is-active {
		background: var(--brand-emerald, #13371b);
		border-color: var(--brand-emerald, #13371b);
		color: #ffffff;
	}

	:global([data-theme='dark']) .matrix-site-tab.is-active {
		background: var(--brand-gold);
		border-color: var(--brand-gold);
		color: #101e14;
	}

	.matrix-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(235px, 100%), 1fr));
		gap: 0.9rem;
	}

	.matrix-card {
		border-radius: 1.05rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.matrix-preview-area {
		border: none;
		padding: 0;
		background: transparent;
		cursor: pointer;
		width: 100%;
	}

	.matrix-dual-bg {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		height: 92px;
	}

	.bg-half {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.5rem;
	}

	.bg-half--light {
		background: #f4f6f8;
	}

	.bg-half--dark {
		background: #1c2024;
	}

	.matrix-card-foot {
		padding: 0.7rem 0.8rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		border-top: 1px solid var(--border);
	}

	.matrix-label {
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--fg-primary);
		line-height: 1.3;
	}

	.matrix-actions {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 0.35rem;
	}

	.dl-mini-btn {
		padding: 0.3rem 0.4rem;
		border-radius: 6px;
		font-size: 0.7rem;
		font-weight: 700;
		cursor: pointer;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		color: var(--fg-primary);
	}

	.dl-mini-btn:hover {
		border-color: var(--brand-leaf);
		color: var(--brand-emerald, #13371b);
	}

	:global([data-theme='dark']) .dl-mini-btn:hover {
		border-color: var(--brand-gold);
		color: var(--brand-gold);
	}

	/* SECTION 04: CHECKLIST */
	.checklist-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (max-width: 780px) {
		.checklist-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.check-item {
		border-radius: 1rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.check-code {
		font-family: monospace;
		font-size: 0.8rem;
		font-weight: 800;
		color: var(--brand-emerald, #13371b);
	}

	:global([data-theme='dark']) .check-code {
		color: var(--brand-gold);
	}

	.check-item p {
		font-size: 0.82rem;
		color: var(--fg-secondary);
		line-height: 1.45;
		margin: 0;
	}
</style>
