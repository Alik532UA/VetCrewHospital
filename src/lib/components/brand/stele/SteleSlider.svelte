<script lang="ts">
	interface Props {
		id: string;
		label: string;
		ariaLabel: string;
		min: number;
		max: number;
		step: number;
		value: number;
	}

	let { id, label, ariaLabel, min, max, step, value = $bindable() }: Props = $props();
</script>

<div class="slider-field">
	<div class="field-info">
		<label for={id}>{label}</label>
		<span class="val-pill">{value} мм</span>
	</div>
	<input
		{id}
		type="range"
		{min}
		{max}
		{step}
		bind:value
		class="stele-slider"
		aria-label={ariaLabel}
	/>
</div>

<style>
	/* CONTROLS SIDEBAR */

	.val-pill {
		font-size: 0.78rem;
		font-weight: 700;
		padding: 0.15rem 0.5rem;
		border-radius: 6px;
		background: var(--bg-secondary);
		border: 1px solid var(--border);
		color: var(--text-primary);
	}

	/* SLIDERS & FIELDS */
	.slider-field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field-info {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.8rem;
		color: var(--text-secondary);
	}

	.stele-slider {
		flex: 1;
		accent-color: #598f3a;
		height: 6px;
		border-radius: 3px;
		cursor: pointer;
	}
</style>
