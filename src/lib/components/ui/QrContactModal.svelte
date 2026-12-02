<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import QRCode from 'qrcode';
	import { X } from '@lucide/svelte';
	import { langStore } from '#lib/controllers/lang.svelte.ts';
	import { getQrStrings } from '#lib/data/qrStrings.ts';
	import { buildQrTargetUrl } from '#lib/services/qrUrl.ts';
	import { standMode } from '#lib/services/standMode.svelte.ts';
	import { focusTrap } from '#lib/utils/focusTrap.ts';
	import StandModeSegmented from './StandModeSegmented.svelte';

	/** Тривалість утримання (мс) на QR-коді для відкриття/закриття прихованого меню режиму. */
	const LONG_PRESS_MS = 750;

	const qrStrings = $derived(getQrStrings(langStore.current));

	let qrDataUrl = $state('');
	let showStandMenu = $state(false);
	let holdTimer: ReturnType<typeof setTimeout> | undefined;

	onMount(async () => {
		const targetUrl = buildQrTargetUrl(window.location.href);
		try {
			const svg = await QRCode.toString(targetUrl, {
				type: 'svg',
				margin: 2,
				width: 220,
				color: {
					dark: '#111827',
					light: '#ffffff'
				}
			});
			qrDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
		} catch {
			qrDataUrl = '';
		}
	});

	onDestroy(() => {
		clearHoldTimer();
	});

	function clearHoldTimer() {
		if (holdTimer !== undefined) {
			clearTimeout(holdTimer);
			holdTimer = undefined;
		}
	}

	function handleQrPointerDown() {
		clearHoldTimer();
		holdTimer = setTimeout(() => {
			showStandMenu = !showStandMenu;
			holdTimer = undefined;
		}, LONG_PRESS_MS);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			standMode.closeModal();
		}
	}
</script>

<div
	class="qr-backdrop"
	role="dialog"
	aria-modal="true"
	aria-labelledby="qr-modal-title"
	data-testid="qr-modal-overlay"
	tabindex="-1"
	onclick={(e) => {
		if (e.target === e.currentTarget) standMode.closeModal();
	}}
	onkeydown={handleKeydown}
	use:focusTrap
>
	<div class="qr-card" data-testid="qr-modal-card">
		<button
			type="button"
			class="qr-close-btn"
			data-testid="qr-modal-close-btn"
			aria-label={qrStrings.close}
			onclick={() => standMode.closeModal()}
		>
			<X size={20} />
		</button>

		<h2 id="qr-modal-title" class="qr-title">{qrStrings.title}</h2>
		<p class="qr-subtitle">{qrStrings.subtitle}</p>

		<!-- Прихований жест для адміністратора стенда: затискання на QR відкриває/закриває перемикач режиму;
		     для відвідувачів рамка QR не є інтерактивним контролом, тому ролі немає свідомо
		     (адміністративний перемикач також дублюється через ?stand=messengers|adaptive|qr). -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="qr-frame"
			data-testid="qr-code-container"
			onpointerdown={handleQrPointerDown}
			onpointerup={clearHoldTimer}
			onpointerleave={clearHoldTimer}
			onpointercancel={clearHoldTimer}
			oncontextmenu={(e) => e.preventDefault()}
		>
			{#if qrDataUrl}
				<img
					src={qrDataUrl}
					alt={qrStrings.title}
					class="qr-image"
					width="200"
					height="200"
					loading="eager"
					decoding="async"
				/>
			{/if}
		</div>

		{#if showStandMenu}
			<StandModeSegmented {qrStrings} />
		{/if}

		<div class="qr-messengers">
			<span class="qr-messengers-label">{qrStrings.messengersLabel}</span>
			<div class="qr-messengers-row">
				<a
					href="tel:+380775010101"
					class="qr-social-link"
					style="--channel-color: #22c55e;"
					aria-label={langStore.t('btn_phone')}
					title={langStore.t('btn_phone_display')}
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path
							d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
						/>
					</svg>
				</a>
				<a
					href="https://t.me/VetCrewHospital"
					target="_blank"
					rel="noopener noreferrer"
					class="qr-social-link"
					style="--channel-color: #24a1de;"
					aria-label="Telegram"
					title="Telegram"
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="m22 2-7 20-4-9-9-4Z" />
						<path d="M22 2 11 13" />
					</svg>
				</a>
				<a
					href="https://www.instagram.com/vet.crew.hospital"
					target="_blank"
					rel="noopener noreferrer"
					class="qr-social-link"
					style="--channel-color: #e1306c;"
					aria-label="Instagram"
					title="Instagram"
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
						<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
						<line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
					</svg>
				</a>
				<a
					href="https://maps.app.goo.gl/sTe5ePLTwwwQEZQz6"
					target="_blank"
					rel="noopener noreferrer"
					class="qr-social-link"
					style="--channel-color: #3b82f6;"
					aria-label={langStore.t('btn_map')}
					title={langStore.t('btn_map_display')}
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
						<circle cx="12" cy="10" r="3" />
					</svg>
				</a>
			</div>
		</div>
	</div>
</div>

<style>
	.qr-backdrop {
		position: fixed;
		inset: 0;
		z-index: 10000;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		background: rgba(0, 0, 0, 0.55);
		-webkit-backdrop-filter: blur(8px);
		backdrop-filter: blur(8px);
	}

	.qr-card {
		position: relative;
		width: min(100%, 390px);
		padding: 28px 24px 24px;
		border-radius: 24px;
		background: var(--panel-bg, rgba(14, 24, 16, 0.92));
		backdrop-filter: blur(20px) saturate(180%);
		-webkit-backdrop-filter: blur(20px) saturate(180%);
		border: 1px solid var(--panel-border, rgba(255, 255, 255, 0.16));
		color: var(--text-primary);
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 14px;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
	}

	.qr-close-btn {
		position: absolute;
		top: 14px;
		right: 14px;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		border: 1px solid var(--panel-border, rgba(255, 255, 255, 0.16));
		background: transparent;
		color: var(--text-primary);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	.qr-title {
		margin: 0;
		font-size: 1.35rem;
		font-weight: 700;
		padding-inline: 36px;
	}

	.qr-subtitle {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.45;
		color: var(--text-secondary);
	}

	.qr-frame {
		width: 220px;
		height: 220px;
		padding: 10px;
		border-radius: 18px;
		background: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		touch-action: none;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
	}

	.qr-frame .qr-image {
		width: 100%;
		height: 100%;
		display: block;
		pointer-events: none;
	}

	.qr-messengers {
		width: 100%;
		padding-top: 10px;
		border-top: 1px solid var(--panel-border, rgba(255, 255, 255, 0.12));
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}

	.qr-messengers-label {
		font-size: 0.85rem;
		color: var(--text-secondary);
	}

	.qr-messengers-row {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
	}

	.qr-social-link {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		color: var(--text-primary);
		border: 1px solid var(--panel-border, rgba(255, 255, 255, 0.12));
		transition:
			transform 0.2s ease,
			color 0.2s ease,
			border-color 0.2s ease;
	}

	.qr-social-link:hover,
	.qr-social-link:focus-visible {
		transform: scale(1.1);
		color: var(--channel-color, var(--brand-leaf));
		border-color: var(--channel-color, var(--brand-leaf));
	}
</style>
