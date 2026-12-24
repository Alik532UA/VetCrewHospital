<script lang="ts">
	import { langStore } from '#lib/lang.svelte.ts';
	import { logService } from '#lib/services/logService.svelte.ts';
	import { portal } from '#lib/utils/portal.ts';

	interface Props {
		titleId: string;
		title: string;
		subtitle: string;
		placeholder: string;
		/** Застосовує текст і повертає причину відмови або null, якщо все гаразд. */
		onimport: (text: string) => string | null;
		onclose: () => void;
	}

	let { titleId, title, subtitle, placeholder, onimport, onclose }: Props = $props();

	let text = $state('');
	let error = $state<string | null>(null);
	let success = $state<string | null>(null);
	let closeTimer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => () => clearTimeout(closeTimer));

	async function pasteFromClipboard() {
		if (!navigator?.clipboard?.readText) return;
		try {
			const pasted = await navigator.clipboard.readText();
			if (pasted) {
				text = pasted.trim();
				error = null;
			}
		} catch (err) {
			logService.warn('brand', 'Clipboard read failed', err);
		}
	}

	function apply() {
		const isUk = langStore.current === 'uk';
		if (!text.trim()) {
			error = isUk
				? 'Будь ласка, вставте скопійований код конфігурації.'
				: 'Please paste the configuration code.';
			return;
		}
		const reason = onimport(text);
		if (reason !== null) {
			error = isUk
				? `Некоректний код конфігурації. Будь ласка, перевірте скопійований текст (${reason}).`
				: `Invalid configuration code. Please verify the copied text (${reason}).`;
			return;
		}
		error = null;
		success = isUk ? 'Конфігурацію успішно застосовано!' : 'Configuration applied successfully!';
		clearTimeout(closeTimer);
		closeTimer = setTimeout(onclose, 600);
	}
</script>

<div use:portal class="config-modal-backdrop" role="presentation" onclick={onclose}>
	<div
		class="config-modal-dialog"
		role="dialog"
		aria-modal="true"
		aria-labelledby={titleId}
		tabindex="-1"
		onclick={(e) => e.stopPropagation()}
		onkeydown={(e) => {
			if (e.key === 'Escape') onclose();
		}}
	>
		<div class="modal-header">
			<div class="modal-title-group">
				<div class="modal-icon-badge">
					<svg
						width="18"
						height="18"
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
				</div>
				<div>
					<h4 id={titleId} class="modal-title">{title}</h4>
					<p class="modal-subtitle">{subtitle}</p>
				</div>
			</div>
			<button
				type="button"
				class="modal-close-btn"
				onclick={onclose}
				aria-label={langStore.current === 'uk' ? 'Закрити' : 'Close'}
			>
				✕
			</button>
		</div>

		<div class="modal-body">
			<div class="modal-input-wrap">
				<textarea class="modal-textarea" bind:value={text} {placeholder} rows="5" spellcheck="false"
				></textarea>
				<button
					type="button"
					class="modal-paste-btn"
					onclick={pasteFromClipboard}
					title={langStore.current === 'uk' ? 'Вставити з буфера обміну' : 'Paste from clipboard'}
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
						<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
					</svg>
					<span>{langStore.current === 'uk' ? 'Вставити' : 'Paste'}</span>
				</button>
			</div>

			{#if error}
				<div class="modal-alert modal-alert--error" role="alert">
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10"></circle>
						<line x1="12" y1="8" x2="12" y2="12"></line>
						<line x1="12" y1="16" x2="12.01" y2="16"></line>
					</svg>
					<span>{error}</span>
				</div>
			{/if}

			{#if success}
				<div class="modal-alert modal-alert--success" role="alert">
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						aria-hidden="true"
					>
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
					<span>{success}</span>
				</div>
			{/if}
		</div>

		<div class="modal-footer">
			<button type="button" class="btn-secondary" onclick={onclose}>
				{langStore.current === 'uk' ? 'Скасувати' : 'Cancel'}
			</button>
			<button type="button" class="btn-primary" onclick={apply}>
				{langStore.current === 'uk' ? 'Застосувати параметри' : 'Apply Configuration'}
			</button>
		</div>
	</div>
</div>

<style>
	/* MODAL DIALOG */
	.config-modal-backdrop {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.65);
		backdrop-filter: blur(4px);
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.25rem;
	}

	.config-modal-dialog {
		background: var(--bg-primary);
		border: 1px solid var(--border);
		border-radius: 16px;
		width: 100%;
		max-width: 540px;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
		display: flex;
		flex-direction: column;
		overflow: hidden;
		animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@keyframes modalPop {
		from {
			opacity: 0;
			transform: scale(0.96) translateY(8px);
		}
		to {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
	}

	.modal-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.25rem 1.25rem 0.75rem 1.25rem;
	}

	.modal-title-group {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.modal-icon-badge {
		width: 36px;
		height: 36px;
		border-radius: 10px;
		background: rgba(0, 120, 63, 0.12);
		color: #00783f;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.modal-title {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
		color: var(--fg-primary);
	}

	.modal-subtitle {
		margin: 0.15rem 0 0 0;
		font-size: 0.76rem;
		color: var(--fg-secondary);
	}

	.modal-close-btn {
		background: none;
		border: none;
		color: var(--fg-secondary);
		font-size: 1.1rem;
		cursor: pointer;
		padding: 0.25rem;
		line-height: 1;
		border-radius: 6px;
		transition: color 0.15s ease;
	}

	.modal-close-btn:hover {
		color: var(--fg-primary);
	}

	.modal-body {
		padding: 0.5rem 1.25rem 1.25rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.modal-input-wrap {
		position: relative;
	}

	.modal-textarea {
		width: 100%;
		box-sizing: border-box;
		padding: 0.75rem 4.5rem 0.75rem 0.75rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 0.78rem;
		line-height: 1.4;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg-secondary);
		color: var(--fg-primary);
		resize: vertical;
		min-height: 110px;
	}

	.modal-textarea:focus {
		outline: none;
		border-color: #00783f;
		box-shadow: 0 0 0 2px rgba(0, 120, 63, 0.2);
	}

	.modal-paste-btn {
		position: absolute;
		top: 0.5rem;
		right: 0.5rem;
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.35rem 0.55rem;
		font-size: 0.72rem;
		font-weight: 600;
		border-radius: 6px;
		border: 1px solid var(--border);
		background: var(--bg-primary);
		color: var(--fg-secondary);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.modal-paste-btn:hover {
		border-color: #00783f;
		color: #00783f;
	}

	.modal-alert {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.6rem 0.85rem;
		border-radius: 8px;
		font-size: 0.78rem;
		line-height: 1.35;
	}

	.modal-alert--error {
		background: rgba(239, 68, 68, 0.12);
		color: #ef4444;
		border: 1px solid rgba(239, 68, 68, 0.25);
	}

	.modal-alert--success {
		background: rgba(16, 185, 129, 0.12);
		color: #10b981;
		border: 1px solid rgba(16, 185, 129, 0.25);
	}

	.modal-footer {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 0.65rem;
		padding: 0.85rem 1.25rem 1.25rem 1.25rem;
		border-top: 1px solid var(--border);
		background: var(--bg-secondary);
	}

	.btn-secondary {
		padding: 0.5rem 0.9rem;
		font-size: 0.82rem;
		font-weight: 600;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--bg-primary);
		color: var(--fg-secondary);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.btn-secondary:hover {
		color: var(--fg-primary);
		border-color: var(--fg-secondary);
	}

	.btn-primary {
		padding: 0.5rem 1.1rem;
		font-size: 0.82rem;
		font-weight: 700;
		border-radius: 8px;
		border: 1px solid #00783f;
		background: #00783f;
		color: #ffffff;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.btn-primary:hover {
		background: #006032;
		border-color: #006032;
	}
</style>
