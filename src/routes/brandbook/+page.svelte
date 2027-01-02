<script lang="ts">
	import { getAbortSignal } from 'svelte';
	import { browser } from '$app/env';
	import type { AssetPath } from '$app/types';
	import '#lib/styles/studio-shell.css';
	import { asset, resolve } from '$app/paths';
	import { langStore } from '#lib/lang.svelte.ts';
	import { themeStore } from '#lib/theme.svelte.ts';
	import LogoCustomizer from '#lib/components/LogoCustomizer.svelte';
	import { downloadUrlAsPng, downloadSvgUrl, getStageBgColor } from '#lib/utils/exportPng.ts';
	import BrandToc, { SECTIONS as BRAND_SECTIONS } from '#lib/components/brand/BrandToc.svelte';
	import BrandSlogan from '#lib/components/brand/BrandSlogan.svelte';
	import AnimalGallery from '#lib/components/brand/AnimalGallery.svelte';
	import QrShowcase from '#lib/components/brand/QrShowcase.svelte';
	import BrandTypography from '#lib/components/brand/BrandTypography.svelte';
	import DoorSignage from '#lib/components/brand/DoorSignage.svelte';
	import BrandColorNav from '#lib/components/brand/BrandColorNav.svelte';
	import PhotoLogos from '#lib/components/brand/PhotoLogos.svelte';
	import WallpaperStudio from '#lib/components/brand/WallpaperStudio.svelte';
	import BusinessCardStudio from '#lib/components/brand/BusinessCardStudio.svelte';
	import StageBgSwitcher, { type StageTheme } from '#lib/components/brand/StageBgSwitcher.svelte';
	import PngDownloadBtn from '#lib/components/brand/PngDownloadBtn.svelte';
	import logoPaths from '#lib/assets/logo-paths.json';
	import vetcrewLogoPaths from '#lib/assets/vetcrew-logo-paths.json';
	import emergencyLogoPaths from '#lib/assets/emergency-logo-paths.json';
	import { FONTS } from '#lib/data/typography.ts';
	import { STELE_DEPARTMENTS, STELE_ARROW_PATH } from '#lib/data/directorySteleData.ts';
	import { generateCardSvg } from '#lib/data/businessCardData.ts';
	import { getOracalColorByCode } from '#lib/data/oracal641Data.ts';
	import { getQrBgShapeById } from '#lib/data/qrBackgroundShapes.ts';
	import { DEFAULT_BG_TRANSFORM, DEFAULT_QR_CONFIG, buildQrSvg } from '#lib/data/qrShowcase.ts';

	const STELE_BG_HEX = getOracalColorByCode('063M')?.hex ?? '#6AA737';
	const STELE_FG_HEX = getOracalColorByCode('613M')?.hex ?? '#005236';

	const QR_OVERVIEW_ITEMS = [
		{
			id: 'reviews',
			nobgFile: 'reviews-nobg.svg',
			fallbackFile: 'reviews.svg',
			bgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardBgCodes.reviews)?.hex ?? '#FEC600',
			fgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardFgCodes.reviews)?.hex ?? '#003C24'
		},
		{
			id: 'website',
			nobgFile: 'website-v2-nobg.svg',
			fallbackFile: 'website-v2.svg',
			bgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardBgCodes.website)?.hex ?? '#E7EAE8',
			fgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardFgCodes.website)?.hex ?? '#003C24'
		},
		{
			id: 'wifi',
			nobgFile: 'wifi-nobg.svg',
			fallbackFile: 'wifi.svg',
			bgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardBgCodes.wifi)?.hex ?? '#6AA737',
			fgHex: getOracalColorByCode(DEFAULT_QR_CONFIG.cardFgCodes.wifi)?.hex ?? '#003C24'
		}
	] as const;

	let overviewQrUrls = $state<Record<string, string>>({});

	$effect(() => {
		if (!browser) return;
		const signal = getAbortSignal();
		const shapeD = getQrBgShapeById(DEFAULT_BG_TRANSFORM.shapeId).d;
		Promise.all(
			QR_OVERVIEW_ITEMS.map(async (item) => {
				try {
					const res = await fetch(asset(`brand/qr/${item.nobgFile}` as AssetPath), { signal });
					if (!res.ok) return [item.id, ''] as const;
					const text = await res.text();
					const inner = text
						.replace(/<svg[^>]*>/i, '')
						.replace(/<\/svg>/i, '')
						.trim();
					const svg = buildQrSvg({
						foregroundInnerSvg: inner,
						bgColorHex: item.bgHex,
						fgColorHex: item.fgHex,
						showBg: true,
						shapeD,
						rotation: DEFAULT_BG_TRANSFORM.rotation,
						flipX: DEFAULT_BG_TRANSFORM.flipX,
						scale: DEFAULT_BG_TRANSFORM.scale,
						offsetX: DEFAULT_BG_TRANSFORM.offsetX,
						offsetY: DEFAULT_BG_TRANSFORM.offsetY
					});
					return [item.id, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`] as const;
				} catch {
					return [item.id, ''] as const;
				}
			})
		).then((pairs) => {
			if (signal.aborted) return;
			const next: Record<string, string> = {};
			for (const [id, url] of pairs) {
				if (url) next[id] = url;
			}
			overviewQrUrls = next;
		});
	});

	const BUTTERFLY_PATH_D =
		'M145.67,128.27c6.5-8.68,11.89-18.24,19.03-26.47,14.64-16.9,46.38-45.5,70.29-32.34,21.57,11.87,12.85,54.35,5.17,72.8-10.58,25.4-26.93,49.67-55.04,56.97-.63,6.11,2.1,10.89,1.59,17.59-.29,3.84-3.37,12.35-6.64,14.35-2.63,1.6-6.24.41-7.93,2.07-1.17,1.15-5.19,15.08-6.61,18.39-6.7,15.57-25.58,41.91-45.75,32.03-11.96-5.86-12.52-22.52-12.15-33.93.1-3.09,2.45-6.35-.45-8.43-18.62,9.62-42.88,17.49-64.05,16.01-58.05-4.04-25.68-72.76,12.06-85.03.64-.21,2.27.36,1.47-1.49-.41-.94-12.57-11.2-14.96-14.04-20.46-24.34-32.56-69.39-29.9-100.84,4.33-51.24,45.32-52.67,75.38-18.64,29.34,33.22,47,84.97,47.48,129.02l-3.08-.6c-15.61-36.43-31.12-82.64-59.84-110.96-6.37-6.28-22.93-20.67-30.51-10.39-8.45,11.46-2.9,53.1.72,67.16,5.54,21.46,12.66,36,28.7,51.3,2.59,2.47,11.15,7.62,11,11.03-.12,2.74-9.23,5.66-11.83,7.11-13.05,7.23-26.65,17.45-31.91,32.09-14.82,41.28,52.18,19.82,70.43,12.43,5.7-2.31,10.76-7.11,17.33-6.18,1.07,11.75-4.35,23.84-3,35.5,1.69,14.65,13.74,6.48,19.96,0,8.26-8.59,23.58-32.86,20.83-44.8-.68-2.96-3.7-4.87-3.83-9.24-.45-14.69,15.02-13.6,24.09-17.92,17.84-8.49,36.02-41.6,39.5-60.5,1.39-7.54,4.9-30.69-7.02-30.1-14.5.71-45.65,32.06-56.05,43.04-2.91,3.08-14.9,19.02-17.98,19.03-5.49-9.13-3.3-21.16-4.53-31.5-1.3-10.96-5.9-19.75-7.75-29.26-1.4-7.21,3.3-8.09,7.65-3.64,3.27,3.34,8.12,18.4,8.12,22.88v15.5Z';

	const STELE_PREVIEW_DEPS = STELE_DEPARTMENTS.slice(0, 2);

	const OVERVIEW_LINEAR_ANIMALS = [
		encodeURI(asset('brand/animals/linear/24 - chimpanzee.svg')),
		encodeURI(asset('brand/animals/linear/35 - leopard.svg')),
		encodeURI(asset('brand/animals/linear/34 - lynx.svg'))
	];

	let previewCardDataUrl = $derived.by(() => {
		const svg = generateCardSvg({
			format: 'standard',
			material: 'solid',
			layout: 'classic',
			side: 'back',
			frostedInk: themeStore.current === 'dark' ? 'white' : 'dark',
			solidTheme: themeStore.current === 'dark' ? 'dark' : 'light',
			emblemVariant: '01',
			showBleed: false,
			lang: langStore.current
		});
		return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
	});

	let copiedVal = $state<string | null>(null);
	let namingStage = $state<StageTheme>('checker');
	let sloganStage = $state<StageTheme>('checker');

	function recolorNamingSvg(svgText: string, color: string): string {
		if (svgText.includes('<image') && svgText.includes('clippath')) {
			return svgText
				.replace(
					/<g class="st1">[\s\S]*?<\/g>/i,
					`<rect x="0" y="0" width="1377.12" height="236.49" fill="${color}" />`
				)
				.replace(
					/<g class="st2">[\s\S]*?<\/g>/i,
					`<rect x="0" y="0" width="1377.12" height="236.49" fill="${color}" />`
				);
		}
		return svgText.replace(/fill:\s*#[0-9a-fA-F]{3,6}/g, `fill: ${color}`);
	}

	async function downloadNamingSvg(url: string, filename: string) {
		await downloadSvgUrl(
			url,
			filename,
			getStageBgColor(namingStage),
			activeNamingColor ? (svg) => recolorNamingSvg(svg, activeNamingColor!) : undefined
		);
	}
	// Active section and color states for universal right-side color palette
	let activeSection = $state<string>('sections-overview');
	let activeLogoColor = $state<string>('#13371B');
	let activeLogoElementName = $state<string>('');
	let activeNamingColor = $state<string | null>(null);
	let activeButterflyColor = $state<string>('#FFB327');
	let activeAnimalColor = $state<string | null>(null);
	let activeSignColor = $state<string | null>(null);
	let activeSignTargetName = $state<string>('');

	let activeColorForNav = $derived.by(() => {
		switch (activeSection) {
			case 'logo-studio':
				return activeLogoColor;
			case 'naming':
				return activeNamingColor;
			case 'slogan':
				return activeButterflyColor;
			case 'animals':
				return activeAnimalColor ?? (themeStore.current === 'dark' ? '#93C84A' : '#13371B');
			case 'door-signs':
				return activeSignColor;
			default:
				return themeStore.current === 'dark' ? '#93C84A' : '#13371B';
		}
	});

	function handleNavColorChange(hex: string) {
		switch (activeSection) {
			case 'logo-studio':
				activeLogoColor = hex;
				break;
			case 'naming':
				activeNamingColor = hex === 'default' ? null : hex;
				break;
			case 'slogan':
				activeButterflyColor = hex;
				break;
			case 'animals':
				activeAnimalColor = hex;
				break;
			case 'door-signs':
				activeSignColor = hex;
				break;
		}
	}

	const colors = [
		{
			hex: '#93C84A',
			name: 'light Green',
			textColor: '#101e14',
			rgb: '147, 200, 74'
		},
		{
			hex: '#598F3A',
			name: 'main Green',
			textColor: '#ffffff',
			rgb: '89, 143, 58'
		},
		{
			hex: '#13371B',
			name: 'dark Green',
			textColor: '#ffffff',
			rgb: '19, 55, 27'
		},
		{
			hex: '#E5E5E5',
			name: 'Light',
			textColor: '#101e14',
			rgb: '229, 229, 229'
		},
		{
			hex: '#FFB327',
			name: 'yellow',
			textColor: '#101e14',
			rgb: '255, 179, 39'
		},
		{
			hex: '#262626',
			name: 'Dark',
			textColor: '#ffffff',
			rgb: '38, 38, 38'
		}
	];

	async function copyToClipboard(val: string) {
		try {
			await navigator.clipboard.writeText(val);
			copiedVal = val;
			setTimeout(() => {
				if (copiedVal === val) copiedVal = null;
			}, 2000);
		} catch {
			// clipboard write may fail if document is not focused or denied
		}
	}

	function jumpToSection(e: MouseEvent, id: string) {
		e.preventDefault();
		activeSection = id;
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
</script>

<svelte:head>
	<title
		>{langStore.current === 'uk'
			? 'Офіційний брендбук — Vet Crew Hospital'
			: 'Official BrandBook — Vet Crew Hospital'}</title
	>
	<meta name="robots" content="noindex, nofollow" />
	<meta
		name="description"
		content={langStore.current === 'uk'
			? 'Внутрішній гайдлайн та брендбук Vet Crew Hospital: колірна палітра, 3D конструктор логотипу, іконки тварин, навігація, слогани та типографіка.'
			: 'Internal guideline and brandbook for Vet Crew Hospital: color palette, 3D logo customizer, animal emblems, signage, slogans, and typography.'}
	/>
</svelte:head>

<main id="main-content" tabindex="-1" class="brandbook-page">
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

					<a href={resolve('favicon')} class="back-link">
						<span>
							{langStore.current === 'uk' ? 'Студія Favicon' : 'Favicon Studio'}
						</span>
					</a>
				</div>

				<div class="header-actions">
					<!-- Theme Toggle Button -->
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
						title={themeStore.current === 'dark'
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

					<!-- Language Toggle Button -->
					<button
						type="button"
						class="header-action-btn lang-switch-btn"
						onclick={() => langStore.toggle()}
						aria-label={langStore.current === 'uk'
							? 'Switch to English'
							: 'Перемкнути на українську'}
						title={langStore.current === 'uk' ? 'Switch to English' : 'Перемкнути на українську'}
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
				<h1 class="main-title">
					{langStore.current === 'uk'
						? 'Брендбук Vet Crew Hospital'
						: 'Vet Crew Hospital BrandBook'}
				</h1>
			</div>
		</header>

		<!-- MAIN 2-COLUMN LAYOUT WITH STICKY TOC -->
		<div class="brandbook-layout">
			<!-- STICKY SIDE NAVIGATION (TOC) -->
			<BrandToc bind:activeId={activeSection} />

			<!-- SECTIONS STACK -->
			<div class="brandbook-sections">
				<!-- COMPACT QUICK-JUMP MENU -->
				<nav
					id="sections-overview"
					class="quick-sections-nav"
					aria-label={langStore.current === 'uk'
						? 'Швидкий перехід по розділах'
						: 'Quick section navigation'}
				>
					<div class="quick-sections-head">
						<span class="quick-sections-label">
							{langStore.current === 'uk' ? 'Розділи брендбуку' : 'BrandBook Sections'}
						</span>
						<span class="quick-sections-count">
							{BRAND_SECTIONS.length - 1}
						</span>
					</div>
					<div class="quick-sections-grid">
						{#each BRAND_SECTIONS.filter((s) => s.id !== 'sections-overview') as sec (sec.id)}
							<a
								href="#{sec.id}"
								class="quick-sec-card"
								class:is-active={activeSection === sec.id}
								onclick={(e) => jumpToSection(e, sec.id)}
							>
								<div class="quick-sec-stage quick-stage--{sec.iconType}" aria-hidden="true">
									{#if sec.iconType === 'palette'}
										<div class="mini-palette-bars">
											{#each colors as c (c.hex)}
												<span
													class="mini-palette-col"
													style:background={c.hex}
													style:color={c.textColor}
												>
													<span class="mini-palette-hex">{c.hex}</span>
												</span>
											{/each}
										</div>
									{:else if sec.iconType === 'paw'}
										<div class="mini-three-logos">
											<!-- 1. Hospital (Canonical) -->
											<svg viewBox="0 0 970.62 970.62" class="mini-logo-item">
												<circle cx="485.31" cy="485.31" r="461.76" fill="#13371B" />
												<g transform="translate(0, 6.15)">
													<g fill="#FFFFFF">
														<path d={logoPaths['paw-toe-right'].d} />
														<path d={logoPaths['paw-toe-center-right'].d} />
														<path d={logoPaths['paw-toe-center-left'].d} />
														<path d={logoPaths['paw-toe-left'].d} />
														<path d={logoPaths['paw-pad'].d} />
													</g>
													<path fill="#FFB327" d={logoPaths['text-vet-crew'].d} />
													<path fill="#598F3A" d={logoPaths['text-hospital'].d} />
												</g>
											</svg>
											<!-- 2. Vet Crew Primary (Canonical: #598F3A circle, #FFB327 paw, #E5E5E5 text) -->
											<svg viewBox="0 0 4096 4096" class="mini-logo-item">
												<circle cx="2048" cy="2048" r="1948.6" fill="#598F3A" />
												<g fill="#FFB327">
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-toe-left']} />
													<path
														fill-rule="evenodd"
														d={vetcrewLogoPaths.paths['paw-toe-center-left']}
													/>
													<path
														fill-rule="evenodd"
														d={vetcrewLogoPaths.paths['paw-toe-center-right']}
													/>
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-toe-right']} />
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-pad']} />
												</g>
												<path
													fill-rule="evenodd"
													fill="#E5E5E5"
													d={vetcrewLogoPaths.paths['text-vet-crew']}
												/>
											</svg>
											<!-- 3. Vet Crew Emergency (Canonical) -->
											<svg viewBox="0 0 970.62 970.62" class="mini-logo-item mini-logo-item--em">
												<circle cx="485.31" cy="485.31" r="461.76" fill="#000000" />
												<g transform="translate(0, 6.15)">
													<g fill="#FFFFFF">
														<path d={emergencyLogoPaths['paw-toe-right'].d} />
														<path d={emergencyLogoPaths['paw-toe-center-right'].d} />
														<path d={emergencyLogoPaths['paw-toe-center-left'].d} />
														<path d={emergencyLogoPaths['paw-toe-left'].d} />
														<path d={emergencyLogoPaths['paw-pad'].d} />
													</g>
													<path fill="#FFFFFF" d={emergencyLogoPaths['text-vet-crew'].d} />
													<path
														transform="translate(474, 758) scale(1.08) translate(-510, -775)"
														fill="#E51919"
														d={emergencyLogoPaths['text-emergency'].d}
													/>
												</g>
											</svg>
										</div>
									{:else if sec.iconType === 'naming'}
										<div class="mini-naming-stack">
											<img
												src={asset('brand/naming/vet-crew-hospital-ua.svg')}
												alt=""
												class="mini-naming-img"
											/>
											<img
												src={asset('brand/subbrands/vet-crew-shop.svg')}
												alt=""
												class="mini-naming-img mini-naming-img--sub"
											/>
										</div>
									{:else if sec.iconType === 'slogan'}
										<div class="mini-slogan-pair">
											<svg viewBox="0 0 260 300" fill="#FFB327" class="mini-slogan-butterfly">
												<path d={BUTTERFLY_PATH_D} />
											</svg>
											<img
												src={asset('brand/slogan/exotic-wild-special-important.svg')}
												alt=""
												class="mini-real-svg mini-real-svg--slogan"
											/>
										</div>
									{:else if sec.iconType === 'animals'}
										<div class="mini-animals-showcase">
											<div class="mini-animals-trio">
												{#each OVERVIEW_LINEAR_ANIMALS as maskUrl (maskUrl)}
													<span class="mini-animal-masked" style:--animal-mask="url('{maskUrl}')"
													></span>
												{/each}
											</div>
											<span class="mini-animals-count">37</span>
										</div>
									{:else if sec.iconType === 'qr'}
										<div class="mini-qr-trio">
											{#each QR_OVERVIEW_ITEMS as item (item.id)}
												<img
													src={overviewQrUrls[item.id] ||
														asset(`brand/qr/${item.fallbackFile}` as AssetPath)}
													alt=""
													class="mini-qr-img"
												/>
											{/each}
										</div>
									{:else if sec.iconType === 'typography'}
										<div class="mini-type-list">
											{#each FONTS as f (f.id)}
												<div class="mini-type-row">
													<span class="mini-type-sample" style:font-family={f.fontFamily}>Aa</span>
													<span class="mini-type-label" style:font-family={f.fontFamily}>
														{f.name}
													</span>
												</div>
											{/each}
										</div>
									{:else if sec.iconType === 'doors'}
										<svg viewBox="0 0 420 265" class="mini-stele-svg">
											<rect x="4" y="4" width="412" height="257" rx="22" fill={STELE_BG_HEX} />
											<rect
												x="16"
												y="16"
												width="388"
												height="233"
												rx="14"
												fill="none"
												stroke={STELE_FG_HEX}
												stroke-width="4"
											/>
											<line
												x1="34"
												y1="132.5"
												x2="386"
												y2="132.5"
												stroke={STELE_FG_HEX}
												stroke-width="2.5"
												stroke-linecap="round"
											/>
											{#each STELE_PREVIEW_DEPS as dep, i (dep.id)}
												{@const cy = 74 + i * 116}
												<g transform="translate(36, {cy - 22}) scale(0.035)">
													{#each dep.paths as p, pIdx (pIdx)}
														<path d={p} fill={STELE_FG_HEX} />
													{/each}
												</g>
												<text
													x="98"
													y={cy + 7}
													fill={STELE_FG_HEX}
													font-size="21"
													font-weight="700"
													font-family="Montserrat, sans-serif"
												>
													{langStore.current === 'uk' ? dep.titleUk : dep.titleEn}
												</text>
												<g transform="translate(352, {cy - 14}) scale(1.2)">
													<path
														d={STELE_ARROW_PATH}
														fill="none"
														stroke={STELE_FG_HEX}
														stroke-width="2.4"
														stroke-linecap="round"
														stroke-linejoin="round"
													/>
												</g>
											{/each}
										</svg>
									{:else if sec.iconType === 'photo'}
										<img
											src={asset('brand/emblems/emblem-animals-01.svg')}
											alt=""
											class="mini-real-svg mini-real-svg--emblem"
										/>
									{:else if sec.iconType === 'wallpaper'}
										<div class="mini-wallpaper-screen">
											<svg viewBox="0 0 4096 4096" class="mini-wallpaper-logo">
												<g class="mini-wallpaper-logo-fill">
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-toe-left']} />
													<path
														fill-rule="evenodd"
														d={vetcrewLogoPaths.paths['paw-toe-center-left']}
													/>
													<path
														fill-rule="evenodd"
														d={vetcrewLogoPaths.paths['paw-toe-center-right']}
													/>
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-toe-right']} />
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['paw-pad']} />
													<path fill-rule="evenodd" d={vetcrewLogoPaths.paths['text-vet-crew']} />
												</g>
											</svg>
											<span class="mini-wallpaper-res">4K • 16:9</span>
										</div>
									{:else if sec.iconType === 'card'}
										<img src={previewCardDataUrl} alt="" class="mini-real-card-img" />
									{/if}
								</div>
								<div class="quick-sec-meta">
									<span class="quick-sec-num">{sec.num}</span>
									<span class="quick-sec-title">
										{langStore.current === 'uk' ? sec.titleUk : sec.titleEn}
									</span>
								</div>
							</a>
						{/each}
					</div>
				</nav>

				<!-- SECTION 01: COLOR PALETTE -->
				<section class="guide-card" id="palette">
					<div class="card-head">
						<span class="step-num">01</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk' ? 'Фірмова колірна палітра' : 'Brand Color Palette'}
							</h2>
						</div>
					</div>

					<div class="palette-grid">
						{#each colors as c (c.hex)}
							<div
								class="color-tile"
								role="button"
								tabindex="0"
								style="--tile-bg: {c.hex}; --tile-fg: {c.textColor};"
								onclick={() => copyToClipboard(c.hex)}
								onkeydown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										e.preventDefault();
										copyToClipboard(c.hex);
									}
								}}
								title={langStore.current === 'uk'
									? `Натисніть для копіювання ${c.hex}`
									: `Click to copy ${c.hex}`}
							>
								<div class="tile-swatch">
									<div class="swatch-top-row">
										<span class="tile-hex">{c.hex}</span>
										<span class="swatch-copy-hint">
											{#if copiedVal === c.hex || copiedVal === `rgb(${c.rgb})`}
												<span class="copied-badge">
													<svg
														width="12"
														height="12"
														viewBox="0 0 24 24"
														fill="none"
														stroke="currentColor"
														stroke-width="3"
													>
														<polyline points="20 6 9 17 4 12"></polyline>
													</svg>
													<span>{langStore.current === 'uk' ? 'Скопійовано!' : 'Copied!'}</span>
												</span>
											{:else}
												<span class="click-hint">
													<svg
														width="12"
														height="12"
														viewBox="0 0 24 24"
														fill="none"
														stroke="currentColor"
														stroke-width="2"
													>
														<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
														<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
														></path>
													</svg>
													<span>{langStore.current === 'uk' ? 'Копіювати' : 'Copy'}</span>
												</span>
											{/if}
										</span>
									</div>
									<span class="tile-tag">{c.name}</span>
								</div>
								<div class="tile-info">
									<div class="copy-actions">
										<button
											type="button"
											class="copy-btn"
											class:is-copied={copiedVal === c.hex}
											onclick={(e) => {
												e.stopPropagation();
												copyToClipboard(c.hex);
											}}
											title={langStore.current === 'uk'
												? `Скопіювати HEX (${c.hex})`
												: `Copy HEX (${c.hex})`}
										>
											<svg
												width="13"
												height="13"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												stroke-width="2"
											>
												{#if copiedVal === c.hex}
													<polyline points="20 6 9 17 4 12"></polyline>
												{:else}
													<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
													<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
												{/if}
											</svg>
											<span>
												{copiedVal === c.hex
													? langStore.current === 'uk'
														? 'Скопійовано!'
														: 'Copied!'
													: c.hex}
											</span>
										</button>

										<button
											type="button"
											class="copy-btn"
											class:is-copied={copiedVal === `rgb(${c.rgb})`}
											onclick={(e) => {
												e.stopPropagation();
												copyToClipboard(`rgb(${c.rgb})`);
											}}
											title={langStore.current === 'uk'
												? `Скопіювати RGB (${c.rgb})`
												: `Copy RGB (${c.rgb})`}
										>
											<svg
												width="13"
												height="13"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												stroke-width="2"
											>
												{#if copiedVal === `rgb(${c.rgb})`}
													<polyline points="20 6 9 17 4 12"></polyline>
												{:else}
													<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
													<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
												{/if}
											</svg>
											<span>
												{copiedVal === `rgb(${c.rgb})`
													? langStore.current === 'uk'
														? 'Скопійовано!'
														: 'Copied!'
													: `RGB: ${c.rgb}`}
											</span>
										</button>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</section>

				<!-- SECTION 02: LOGO ANATOMY & STUDIO -->
				<section class="guide-card" id="logo-studio">
					<div class="card-head">
						<span class="step-num">02</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Логотип та генератор кольорів'
									: 'Logo & Color Studio'}
							</h2>
						</div>
					</div>

					<LogoCustomizer
						brandColors={colors}
						externalColor={activeLogoColor}
						onElementChange={(name, col) => {
							activeLogoElementName = name;
							activeLogoColor = col;
						}}
					/>
				</section>

				<!-- SECTION 03: UKRAINIAN NAMING & SUB-BRANDS -->
				<section class="guide-card" id="naming">
					<div class="card-head card-head--with-action">
						<div class="card-head-title-wrap">
							<span class="step-num">03</span>
							<div>
								<h2 class="card-title">
									{langStore.current === 'uk'
										? 'Офіційна назва та суббренди'
										: 'Official Naming & Sub-brands'}
								</h2>
							</div>
						</div>
						<StageBgSwitcher bind:current={namingStage} />
					</div>

					<div class="naming-grid">
						<!-- Ukrainian Wordmark -->
						<div class="branding-card">
							<div class="branding-preview-stage stage--{namingStage}">
								{#if activeNamingColor}
									<div
										class="branding-svg-masked"
										role="img"
										aria-label="ВЕТ КРЮ ХОСПІТАЛ"
										style:--naming-color={activeNamingColor}
										style:--naming-mask="url('{asset('brand/naming/vet-crew-hospital-ua.svg')}')"
									></div>
								{:else}
									<img
										src={asset('brand/naming/vet-crew-hospital-ua.svg')}
										alt="ВЕТ КРЮ ХОСПІТАЛ"
										class="branding-svg-img"
									/>
								{/if}
							</div>
							<div class="branding-info">
								<h3 class="branding-title">
									{langStore.current === 'uk' ? 'Вет Крю Хоспітал (UA)' : 'Vet Crew Hospital (UA)'}
								</h3>
								<div class="branding-actions">
									<button
										type="button"
										class="download-brand-btn svg-btn"
										onclick={() =>
											downloadNamingSvg(
												asset('brand/naming/vet-crew-hospital-ua.svg'),
												'vet-crew-hospital-ua.svg'
											)}
									>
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
										<span>{langStore.current === 'uk' ? 'SVG (Вектор)' : 'Vector (SVG)'}</span>
									</button>
									<PngDownloadBtn
										onselect={(res) =>
											downloadUrlAsPng(
												asset('brand/naming/vet-crew-hospital-ua.svg'),
												`vet-crew-hospital-ua-${res.label}.png`,
												res.px,
												activeNamingColor
													? (svg) => recolorNamingSvg(svg, activeNamingColor!)
													: undefined,
												getStageBgColor(namingStage)
											)}
										btnClass="download-brand-btn"
									/>
								</div>
							</div>
						</div>

						<!-- Sub-brand: Shop -->
						<div class="branding-card">
							<div class="branding-preview-stage stage--{namingStage}">
								{#if activeNamingColor}
									<div
										class="branding-svg-masked"
										role="img"
										aria-label="VET CREW SHOP"
										style:--naming-color={activeNamingColor}
										style:--naming-mask="url('{asset('brand/subbrands/vet-crew-shop.svg')}')"
									></div>
								{:else}
									<img
										src={asset('brand/subbrands/vet-crew-shop.svg')}
										alt="VET CREW SHOP"
										class="branding-svg-img"
									/>
								{/if}
							</div>
							<div class="branding-info">
								<h3 class="branding-title">VET CREW SHOP</h3>
								<div class="branding-actions">
									<button
										type="button"
										class="download-brand-btn svg-btn"
										onclick={() =>
											downloadNamingSvg(
												asset('brand/subbrands/vet-crew-shop.svg'),
												'vet-crew-shop.svg'
											)}
									>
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
										<span>{langStore.current === 'uk' ? 'SVG (Вектор)' : 'Vector (SVG)'}</span>
									</button>
									<PngDownloadBtn
										onselect={(res) =>
											downloadUrlAsPng(
												asset('brand/subbrands/vet-crew-shop.svg'),
												`vet-crew-shop-${res.label}.png`,
												res.px,
												activeNamingColor
													? (svg) => recolorNamingSvg(svg, activeNamingColor!)
													: undefined,
												getStageBgColor(namingStage)
											)}
										btnClass="download-brand-btn"
									/>
								</div>
							</div>
						</div>
					</div>
				</section>

				<!-- SECTION 04: BRAND SLOGAN & MISSION -->
				<section class="guide-card" id="slogan">
					<div class="card-head card-head--with-action">
						<div class="card-head-title-wrap">
							<span class="step-num">04</span>
							<div>
								<h2 class="card-title">
									{langStore.current === 'uk'
										? 'Фірмовий слоган та цінності'
										: 'Brand Slogan & Values'}
								</h2>
							</div>
						</div>
						<StageBgSwitcher bind:current={sloganStage} />
					</div>

					<BrandSlogan stageTheme={sloganStage} bind:butterflyColor={activeButterflyColor} />
				</section>

				<!-- SECTION 05: ANIMAL ICONOGRAPHY (37) -->
				<section class="guide-card" id="animals">
					<div class="card-head">
						<span class="step-num">05</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Фірмова іконографіка (37 тварин)'
									: 'Animal Iconography (37 Species)'}
							</h2>
						</div>
					</div>

					<AnimalGallery bind:customSelectedColor={activeAnimalColor} />
				</section>

				<!-- SECTION 06: QR SIGNAGE & SERVICING -->
				<section class="guide-card" id="qr">
					<div class="card-head">
						<span class="step-num">06</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'QR-навігація та таблички сервісів'
									: 'QR Signage & Service Plaques'}
							</h2>
						</div>
					</div>

					<QrShowcase />
				</section>

				<!-- SECTION 07: TYPOGRAPHY -->
				<section class="guide-card" id="typography">
					<div class="card-head">
						<span class="step-num">07</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk' ? 'Типографіка' : 'Typography'}
							</h2>
						</div>
					</div>

					<BrandTypography />
				</section>

				<!-- SECTION 08: CLINIC & DOOR SIGNAGE -->
				<section class="guide-card" id="door-signs">
					<div class="card-head">
						<span class="step-num">08</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Дверні таблички та навігація відділень'
									: 'Door Signage & Department Navigation'}
							</h2>
						</div>
					</div>

					<DoorSignage
						bind:customSelectedColor={activeSignColor}
						bind:activeTargetName={activeSignTargetName}
					/>
				</section>

				<!-- SECTION 09: PHOTO EMBLEMS -->
				<section class="guide-card" id="photo-logos">
					<div class="card-head">
						<span class="step-num">09</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Комплексний логотип з тваринами'
									: 'Composite Logos with Animals'}
							</h2>
						</div>
					</div>

					<PhotoLogos />
				</section>

				<!-- SECTION 10: WALLPAPER STUDIO -->
				<section class="guide-card" id="wallpapers">
					<div class="card-head">
						<span class="step-num">10</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Генератор шпалер для ПК та смартфонів'
									: 'Wallpaper Studio (PC & Mobile)'}
							</h2>
						</div>
					</div>

					<WallpaperStudio brandColors={colors} />
				</section>

				<!-- SECTION 11: BUSINESS CARD STUDIO -->
				<section class="guide-card" id="business-card">
					<div class="card-head">
						<span class="step-num">11</span>
						<div>
							<h2 class="card-title">
								{langStore.current === 'uk'
									? 'Фірмова візитка госпіталю (Business Card Studio)'
									: 'Official Hospital Business Card Studio'}
							</h2>
						</div>
					</div>

					<BusinessCardStudio />
				</section>
			</div>
			<!-- STICKY RIGHT UNIVERSAL COLOR NAVIGATION -->
			<BrandColorNav
				{activeSection}
				selectedColor={activeColorForNav}
				onColorChange={handleNavColorChange}
				onSectionActive={(sec) => (activeSection = sec)}
				activeTargetName={activeSection === 'logo-studio'
					? activeLogoElementName
					: activeSection === 'door-signs'
						? activeSignTargetName
						: ''}
			/>
		</div>
	</div>
</main>

<style>
	@media (min-width: 901px) {
		.brandbook-layout {
			grid-template-columns: 64px minmax(0, 1fr) 64px;
		}
	}

	/* QUICK SECTIONS MENU ABOVE PALETTE */
	.quick-sections-nav {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		border-radius: 1.25rem;
		padding: 1rem 1.25rem;
		backdrop-filter: blur(16px);
	}

	.quick-sections-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.quick-sections-label {
		font-size: 0.78rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--fg-secondary);
	}

	.quick-sections-count {
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--brand-emerald, #13371b);
		background: rgba(89, 143, 58, 0.12);
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		font-variant-numeric: tabular-nums;
	}

	:global([data-theme='dark']) .quick-sections-count {
		color: var(--brand-gold, #ffb327);
		background: rgba(255, 179, 39, 0.14);
	}

	.quick-sections-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.85rem;
	}

	@media (max-width: 1080px) {
		.quick-sections-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (max-width: 720px) {
		.quick-sections-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 440px) {
		.quick-sections-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.quick-sec-card {
		display: flex;
		flex-direction: column;
		border-radius: 14px;
		background: var(--bg-secondary);
		border: 1.5px solid var(--border);
		padding: 0.55rem;
		gap: 0.55rem;
		text-decoration: none;
		color: var(--fg-primary);
		transition: all 0.2s ease;
		min-width: 0;
	}

	.quick-sec-card:hover:not(.is-active) {
		border-color: var(--border-hover, rgba(89, 143, 58, 0.45));
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
	}

	.quick-sec-card.is-active {
		border-color: var(--studio-choice-active-border, var(--brand-leaf));
		background: var(--panel-bg);
		box-shadow: var(--studio-choice-active-ring);
	}

	.quick-sec-stage {
		height: 152px;
		width: 100%;
		border-radius: 10px;
		background: var(--panel-bg);
		border: 1px solid var(--border);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		padding: 0.6rem;
		box-sizing: border-box;
	}

	:global([data-theme='dark']) .quick-stage--photo {
		background: #e9f0e9;
		border-color: rgba(255, 255, 255, 0.16);
	}

	.quick-stage--qr {
		background: #141716;
		border-color: rgba(255, 255, 255, 0.12);
		padding: 0.25rem;
	}

	.quick-sec-meta {
		display: flex;
		align-items: baseline;
		gap: 0.4rem;
		padding: 0 0.25rem 0.15rem;
		min-width: 0;
	}

	.quick-sec-num {
		font-size: 0.74rem;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		color: var(--brand-leaf, #598f3a);
		flex-shrink: 0;
	}

	:global([data-theme='dark']) .quick-sec-num {
		color: var(--brand-gold, #ffb327);
	}

	.quick-sec-title {
		font-size: 0.82rem;
		font-weight: 700;
		color: var(--fg-primary);
		line-height: 1.25;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	/* MINIATURE BRAND ELEMENTS INSIDE EACH CARD */
	.mini-palette-bars {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		width: 100%;
		height: 100%;
		border-radius: 7px;
		overflow: hidden;
		border: 1px solid rgba(0, 0, 0, 0.1);
	}

	.mini-palette-col {
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding-bottom: 5px;
	}

	.mini-palette-hex {
		font-size: 0.5rem;
		font-weight: 800;
		font-family: monospace;
		writing-mode: vertical-rl;
		transform: rotate(180deg);
		opacity: 0.9;
		letter-spacing: 0.02em;
	}

	.mini-three-logos {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		align-items: center;
		justify-items: center;
		gap: 6px;
		width: 100%;
	}

	.mini-logo-item {
		width: 100%;
		max-width: 64px;
		aspect-ratio: 1;
		filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.18));
	}

	:global([data-theme='dark']) .mini-logo-item--em circle {
		stroke: rgba(255, 255, 255, 0.22);
		stroke-width: 24;
	}

	.mini-real-svg {
		max-width: 92%;
		max-height: 92%;
		object-fit: contain;
	}

	.mini-slogan-pair {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		width: 100%;
		height: 100%;
	}

	.mini-slogan-butterfly {
		width: 52px;
		height: 60px;
		flex-shrink: 0;
		filter: drop-shadow(0 3px 8px rgba(255, 179, 39, 0.25));
	}

	.mini-real-svg--slogan {
		max-width: calc(100% - 62px);
		max-height: 94%;
	}

	:global([data-theme='dark']) .mini-real-svg--slogan {
		filter: brightness(1.15);
	}

	.mini-naming-stack {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 12px;
		width: 100%;
		height: 100%;
	}

	.mini-naming-img {
		max-width: 98%;
		max-height: 52px;
		object-fit: contain;
	}

	.mini-naming-img--sub {
		max-height: 29px;
	}

	:global([data-theme='dark']) .mini-naming-img {
		filter: brightness(1.35);
	}

	.mini-animals-showcase {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(89, 143, 58, 0.08);
		border-radius: 7px;
		padding: 8px;
	}

	.mini-animals-trio {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 6px;
		place-items: center;
		width: 100%;
		height: 100%;
	}

	.mini-animal-masked {
		width: 54px;
		height: 54px;
		background-color: #13371b;
		-webkit-mask-image: var(--animal-mask);
		mask-image: var(--animal-mask);
		-webkit-mask-size: contain;
		mask-size: contain;
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
	}

	:global([data-theme='dark']) .mini-animal-masked {
		background-color: #93c84a;
	}

	.mini-animals-count {
		position: absolute;
		bottom: 6px;
		right: 8px;
		font-size: 0.72rem;
		font-weight: 800;
		padding: 2px 7px;
		border-radius: 999px;
		background: #13371b;
		color: #ffffff;
	}

	:global([data-theme='dark']) .mini-animals-count {
		background: #598f3a;
	}

	.mini-qr-trio {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		align-items: center;
		justify-items: center;
		gap: 0.15rem;
		width: 100%;
		height: 100%;
	}

	.mini-qr-img {
		width: 100%;
		height: 100%;
		max-height: 140px;
		object-fit: contain;
		transform: scale(1.24);
		filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.28));
	}

	.mini-type-list {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 9px;
		width: 100%;
		padding: 0 4px;
	}

	.mini-type-row {
		display: flex;
		align-items: baseline;
		gap: 9px;
		min-width: 0;
	}

	.mini-type-sample {
		font-size: 1.24rem;
		font-weight: 700;
		color: var(--brand-leaf, #598f3a);
		line-height: 1;
		flex-shrink: 0;
	}

	:global([data-theme='dark']) .mini-type-sample {
		color: var(--brand-gold, #ffb327);
	}

	.mini-type-label {
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--fg-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.mini-stele-svg {
		width: 100%;
		height: 100%;
		max-height: 128px;
		object-fit: contain;
		filter: drop-shadow(0 4px 10px rgba(19, 55, 27, 0.25));
	}

	.mini-wallpaper-screen {
		position: relative;
		height: 112px;
		aspect-ratio: 16 / 9;
		max-width: 100%;
		border-radius: 8px;
		background: #e5e5e5;
		border: 1.5px solid rgba(19, 55, 27, 0.18);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
	}

	:global([data-theme='dark']) .mini-wallpaper-screen {
		background: #262626;
		border-color: rgba(147, 200, 74, 0.35);
		box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
	}

	.mini-wallpaper-logo {
		width: 56px;
		height: 56px;
	}

	.mini-wallpaper-logo-fill {
		fill: #13371b;
	}

	:global([data-theme='dark']) .mini-wallpaper-logo-fill {
		fill: #93c84a;
	}

	.mini-wallpaper-res {
		position: absolute;
		bottom: 5px;
		right: 7px;
		font-size: 0.56rem;
		font-weight: 700;
		color: #13371b;
		opacity: 0.75;
		letter-spacing: 0.04em;
	}

	:global([data-theme='dark']) .mini-wallpaper-res {
		color: rgba(255, 255, 255, 0.75);
	}

	.mini-real-card-img {
		max-width: 96%;
		max-height: 126px;
		border-radius: 8px;
		object-fit: contain;
		box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
	}

	/* PALETTE GRID */
	#palette {
		container-type: inline-size;
	}

	.palette-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
		width: 100%;
		max-width: 100%;
		min-width: 0;
	}

	@container (max-width: 840px) {
		.palette-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@container (max-width: 560px) {
		.palette-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.color-tile {
		border-radius: 1.25rem;
		overflow: hidden;
		border: 1px solid var(--border);
		background: var(--panel-bg);
		display: flex;
		flex-direction: column;
		cursor: pointer;
		outline: none;
		user-select: none;
		transition:
			transform 0.25s ease,
			box-shadow 0.25s ease,
			border-color 0.2s ease;
	}

	.color-tile:hover,
	.color-tile:focus-visible {
		transform: translateY(-4px);
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
		border-color: var(--border-hover);
	}

	.tile-swatch {
		height: 130px;
		background-color: var(--tile-bg);
		color: var(--tile-fg);
		padding: 1rem;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		position: relative;
	}

	.swatch-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.swatch-copy-hint {
		font-size: 0.7rem;
		font-weight: 700;
		padding: 0.2rem 0.55rem;
		border-radius: 9999px;
		background: rgba(0, 0, 0, 0.15);
		color: var(--tile-fg);
		backdrop-filter: blur(4px);
		transition: all 0.2s ease;
	}

	.color-tile:hover .swatch-copy-hint {
		background: rgba(0, 0, 0, 0.25);
	}

	.copied-badge,
	.click-hint {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
	}

	.copied-badge {
		font-weight: 800;
	}

	.click-hint {
		opacity: 0.85;
	}

	.color-tile:hover .click-hint {
		opacity: 1;
	}

	.tile-hex {
		font-family: monospace;
		font-weight: 800;
		font-size: 1.25rem;
		letter-spacing: 0.04em;
	}

	.tile-tag {
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		opacity: 0.85;
	}

	.tile-info {
		padding: 1rem 1.25rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.copy-actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
	}

	.copy-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.45rem 0.55rem;
		border-radius: 8px;
		background: var(--bg-secondary);
		color: var(--fg-primary);
		font-family: monospace;
		font-size: 0.76rem;
		font-weight: 700;
		cursor: pointer;
		border: 1px solid var(--border);
		transition: all 0.2s ease;
		text-align: center;
		white-space: nowrap;
	}

	.copy-btn:hover {
		border-color: var(--border-hover);
		background: var(--panel-bg);
		color: var(--brand-leaf, #598f3a);
	}

	:global(.dark) .copy-btn:hover {
		color: var(--brand-gold, #ffb327);
	}

	.copy-btn.is-copied {
		background: var(--brand-emerald, #13371b);
		color: #ffffff;
		border-color: var(--brand-emerald, #13371b);
		box-shadow: 0 2px 8px rgba(19, 55, 27, 0.25);
	}

	:global(.dark) .copy-btn.is-copied {
		background: var(--brand-gold, #ffb327);
		color: #101e14;
		border-color: var(--brand-gold, #ffb327);
		box-shadow: 0 2px 8px rgba(255, 179, 39, 0.25);
	}

	/* SECTION 03: NAMING & SUB-BRANDS */
	#naming {
		container-type: inline-size;
	}

	.naming-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.5rem;
		width: 100%;
		max-width: 100%;
		min-width: 0;
	}

	@container (max-width: 720px) {
		.naming-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.branding-card {
		position: relative;
		display: flex;
		flex-direction: column;
		border-radius: 1.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		overflow: visible;
		transition: all 0.2s ease;
	}

	.branding-card:hover {
		border-color: var(--border-hover);
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
	}

	.branding-preview-stage {
		height: 180px;
		background: var(--panel-bg);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		border-bottom: 1px solid var(--border);
		border-top-left-radius: 1.2rem;
		border-top-right-radius: 1.2rem;
	}

	.branding-svg-img {
		max-width: 90%;
		max-height: 90%;
		object-fit: contain;
		filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.08));
	}

	:global([data-theme='dark']) .branding-svg-img {
		filter: brightness(1.2) drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5));
	}

	.branding-svg-masked {
		width: 90%;
		height: 90%;
		background-color: var(--naming-color);
		-webkit-mask-image: var(--naming-mask);
		mask-image: var(--naming-mask);
		-webkit-mask-size: contain;
		mask-size: contain;
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
		filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.08));
		transition: background-color 0.2s ease;
	}

	.branding-info {
		padding: 1rem 1.25rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.branding-title {
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--fg-primary);
		margin: 0;
	}

	.branding-actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6rem;
		margin: 0;
	}

	@media (max-width: 520px) {
		.branding-actions {
			grid-template-columns: 1fr;
		}
	}

	.download-brand-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.55rem 0.85rem;
		border-radius: 8px;
		font-size: 0.76rem;
		font-weight: 700;
		text-decoration: none;
		transition: all 0.18s ease;
		cursor: pointer;
		text-align: center;
		white-space: nowrap;
		background: rgba(19, 55, 27, 0.08);
		border: 1px solid rgba(19, 55, 27, 0.22);
		color: var(--brand-emerald, #13371b);
	}

	.download-brand-btn:hover:not(:disabled) {
		background: var(--brand-emerald, #13371b);
		border-color: var(--brand-emerald, #13371b);
		color: #ffffff;
		transform: translateY(-1px);
		box-shadow: 0 4px 12px rgba(19, 55, 27, 0.25);
	}

	:global([data-theme='dark']) .download-brand-btn,
	:global(.dark) .download-brand-btn {
		background: rgba(255, 179, 39, 0.12);
		border: 1px solid rgba(255, 179, 39, 0.35);
		color: var(--brand-gold, #ffb327);
	}

	:global([data-theme='dark']) .download-brand-btn:hover:not(:disabled),
	:global(.dark) .download-brand-btn:hover:not(:disabled) {
		background: var(--brand-gold, #ffb327);
		border-color: var(--brand-gold, #ffb327);
		color: #101e14;
		box-shadow: 0 4px 14px rgba(255, 179, 39, 0.35);
	}

	.download-brand-btn:disabled {
		opacity: 0.55;
		cursor: wait;
	}

	/* RESPONSIVE */
	@media (max-width: 900px) {
		.palette-grid {
			grid-template-columns: 1fr;
		}

		.naming-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
