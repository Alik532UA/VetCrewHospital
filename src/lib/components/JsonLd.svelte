<script lang="ts">
	import { jsonLdScript } from '#lib/security/jsonLd.ts';

	interface Props {
		schema: object;
	}

	let { schema }: Props = $props();
</script>

<svelte:head>
	{@html jsonLdScript(schema)}
</svelte:head>
