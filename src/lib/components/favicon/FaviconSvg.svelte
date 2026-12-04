<script lang="ts">
	import {
		PAD_IN_PAW_TRANSFORM,
		getFaviconSvgModel,
		type ContainerShape,
		type MicroBadgeId,
		type PawRenderStyle,
		type ProjectColors,
		type SiteMarkId,
		type SvgPrimitive
	} from '#lib/data/faviconShowcase.ts';

	interface Props {
		style: PawRenderStyle;
		shape: ContainerShape;
		colors: ProjectColors;
		badge?: MicroBadgeId;
		mark?: SiteMarkId;
		size?: number;
		title?: string;
		className?: string;
		decorative?: boolean;
	}

	let {
		style,
		shape,
		colors,
		badge = 'none',
		mark = 'paw',
		size = 64,
		title = 'Vet Crew Favicon',
		className = '',
		decorative = false
	}: Props = $props();

	let model = $derived(getFaviconSvgModel({ style, shape, colors, badge, mark }));
</script>

{#snippet renderPrimitive(glyph: SvgPrimitive)}
	{#if glyph.tag === 'rect'}
		<rect
			x={glyph.x}
			y={glyph.y}
			width={glyph.width}
			height={glyph.height}
			rx={glyph.rx}
			fill={glyph.fill}
		/>
	{:else if glyph.tag === 'path'}
		<path
			d={glyph.d}
			fill={glyph.fill}
			stroke={glyph.stroke}
			stroke-width={glyph.strokeWidth}
			stroke-linecap={glyph.strokeLinecap}
			stroke-linejoin={glyph.strokeLinejoin}
		/>
	{:else if glyph.tag === 'circle'}
		<circle
			cx={glyph.cx}
			cy={glyph.cy}
			r={glyph.r}
			fill={glyph.fill}
			stroke={glyph.stroke}
			stroke-width={glyph.strokeWidth}
		/>
	{:else if glyph.tag === 'ellipse'}
		<ellipse
			cx={glyph.cx}
			cy={glyph.cy}
			rx={glyph.rx}
			ry={glyph.ry}
			fill={glyph.fill}
			stroke={glyph.stroke}
			stroke-width={glyph.strokeWidth}
		/>
	{:else if glyph.tag === 'line'}
		<line
			x1={glyph.x1}
			y1={glyph.y1}
			x2={glyph.x2}
			y2={glyph.y2}
			stroke={glyph.stroke}
			stroke-width={glyph.strokeWidth}
		/>
	{/if}
{/snippet}

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 512 512"
	width={size}
	height={size}
	class={className}
	role={decorative ? undefined : 'img'}
	aria-label={decorative ? undefined : title}
	aria-hidden={decorative ? 'true' : undefined}
>
	{#if !decorative}
		<title>{title}</title>
	{/if}

	{#if model.container}
		{#if model.container.tag === 'circle'}
			<circle
				cx={model.container.cx}
				cy={model.container.cy}
				r={model.container.r}
				fill={model.container.fill}
				stroke={model.container.stroke}
				stroke-width={model.container.strokeWidth}
			/>
		{:else if model.container.tag === 'rect'}
			<rect
				x={model.container.x}
				y={model.container.y}
				width={model.container.width}
				height={model.container.height}
				rx={model.container.rx}
				fill={model.container.fill}
			/>
		{/if}
	{/if}

	{#if model.siteMarkPrimitives.length > 0}
		<g id="site-mark">
			{#each model.siteMarkPrimitives as glyph, idx (`mark-${idx}`)}
				{@render renderPrimitive(glyph)}
			{/each}
		</g>
	{:else}
		<g transform={model.pawTransform}>
			{#each model.pawLayers as layer, i (`${layer.fillRule ?? 'solid'}-${i}`)}
				<g fill={layer.toesFill} fill-rule={layer.fillRule}>
					{#each layer.toes as d (d)}
						<path {d} />
					{/each}
				</g>
				<g transform={PAD_IN_PAW_TRANSFORM} fill={layer.padFill} fill-rule={layer.fillRule}>
					<path d={layer.pad} />
				</g>
			{/each}
		</g>
	{/if}

	{#if model.badgeCircle}
		<g id="subbrand-badge">
			<circle
				cx={model.badgeCircle.cx}
				cy={model.badgeCircle.cy}
				r={model.badgeCircle.r}
				fill={model.badgeCircle.fill}
				stroke={model.badgeCircle.stroke ?? 'none'}
				stroke-width={model.badgeCircle.strokeWidth ?? 0}
			/>
			{#each model.badgeGlyphs as glyph, idx (`glyph-${idx}`)}
				{@render renderPrimitive(glyph)}
			{/each}
		</g>
	{/if}
</svg>
