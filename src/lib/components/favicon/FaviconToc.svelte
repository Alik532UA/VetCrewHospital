<script lang="ts">
	import SectionToc, { type SectionTocItem } from '$lib/components/brand/SectionToc.svelte';

	interface TocSection extends SectionTocItem {
		iconType: 'tabs' | 'studio' | 'variants' | 'checklist';
	}

	export const FAVICON_SECTIONS: TocSection[] = [
		{
			id: 'browser-tabs',
			num: '01',
			titleUk: 'Вкладки 16px (Було / Стало)',
			titleEn: '16px Tabs (Before / After)',
			iconType: 'tabs'
		},
		{
			id: 'collection-studio',
			num: '02',
			titleUk: 'Колекція та кольори (7 сайтів)',
			titleEn: 'Collection & Export (7 Sites)',
			iconType: 'studio'
		},
		{
			id: 'variants-matrix',
			num: '03',
			titleUk: 'Анатомія та 16 варіантів',
			titleEn: 'Anatomy & 16 Variants',
			iconType: 'variants'
		},
		{
			id: 'rollout-checklist',
			num: '04',
			titleUk: 'Чекліст впровадження',
			titleEn: 'Rollout Checklist',
			iconType: 'checklist'
		}
	];

	interface Props {
		activeId?: string;
	}

	let { activeId = $bindable('browser-tabs') }: Props = $props();
</script>

<SectionToc
	sections={FAVICON_SECTIONS}
	bind:activeId
	navLabelUk="Зміст сторінки Favicon"
	navLabelEn="Favicon Page Contents"
>
	{#snippet icon(s)}
		{#if s.iconType === 'tabs'}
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
				<rect width="20" height="16" x="2" y="4" rx="2" />
				<path d="M2 9h20" />
				<path d="M9 4v5" />
				<path d="M15 4v5" />
			</svg>
		{:else if s.iconType === 'studio'}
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
				<path
					d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"
				/>
			</svg>
		{:else if s.iconType === 'variants'}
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
				<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
				<path d="M12 12l8-4.5" />
				<path d="M12 12v9" />
				<path d="M12 12L4 7.5" />
			</svg>
		{:else}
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
				<path d="M9 11l3 3L22 4" />
				<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
			</svg>
		{/if}
	{/snippet}
</SectionToc>
