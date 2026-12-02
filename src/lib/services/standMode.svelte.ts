import { browser } from '$app/environment';
import { storage } from './storage';

export type ContactMode = 'messengers' | 'adaptive' | 'qr';

/** Ключ у сховищі. Префікс проєкту додає фасад (`vetcrewhospital_`). */
const STORAGE_KEY = 'standMode';

/**
 * Визначає, чи пристрій є телефоном / сенсорним / вузьким екраном.
 * У режимі `adaptive` таким пристроям відкриваємо одразу канали зв'язку,
 * а комп'ютерам із мишею — одразу QR-код.
 */
export function isMobileOrTouchDevice(): boolean {
	if (!browser || typeof window === 'undefined') return false;
	const hasCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
	return hasCoarsePointer || window.innerWidth <= 768;
}

function parseStoredMode(raw: string | null): ContactMode {
	if (raw === 'messengers' || raw === '0') return 'messengers';
	if (raw === 'qr' || raw === '1') return 'qr';
	return 'adaptive';
}

class StandModeState {
	/**
	 * Режим роботи кнопок зв'язку:
	 * - `messengers`: всюди канали зв'язку відкриваються напряму
	 * - `adaptive` (типовий / Авто): на ПК QR-код відкривається лише при натисканні на Telegram,
	 *   решта каналів ведуть напряму; на телефоні всі канали ведуть напряму
	 * - `qr`: всюди одразу QR-код (режим демонстраційного стенда)
	 */
	mode = $state<ContactMode>('adaptive');
	modalOpen = $state(false);

	constructor() {
		if (browser) {
			this.mode = parseStoredMode(storage.get(STORAGE_KEY));
		}
	}

	/** Чи активний зараз перехват у QR-режим на поточному пристрої (для `qr` або `adaptive` на ПК). */
	get enabled(): boolean {
		if (this.mode === 'qr') return true;
		if (this.mode === 'messengers') return false;
		return !isMobileOrTouchDevice();
	}

	/**
	 * Чи має натискання на конкретний канал відкривати QR-модалку замість прямого переходу:
	 * - у режимі `qr` — для всіх каналів;
	 * - у режимі `adaptive` (Авто) на ПК — лише для `telegram`, інші канали ведуть напряму;
	 * - у режимі `messengers` або на мобільних у `adaptive` — не перехоплюється.
	 */
	shouldInterceptChannel(channelId?: string): boolean {
		if (!this.enabled) return false;
		if (this.mode === 'adaptive') {
			return channelId === 'telegram';
		}
		return true;
	}

	/**
	 * Застосовує `?stand=` (`messengers` | `adaptive` | `qr` | `1` | `0`) з URL
	 * і зберігає вибір у `localStorage`.
	 */
	applyParam(value: string | null): void {
		if (value === '1' || value === 'qr') this.setMode('qr');
		else if (value === '0' || value === 'messengers') this.setMode('messengers');
		else if (value === 'adaptive') this.setMode('adaptive');
	}

	setMode(mode: ContactMode): void {
		this.mode = mode;
		storage.set(STORAGE_KEY, mode);
	}

	openModal(): void {
		this.modalOpen = true;
	}

	closeModal(): void {
		this.modalOpen = false;
	}

	/**
	 * Перехоплює клік по кнопці зв'язку: якщо для цього каналу активний QR-пріоритет,
	 * відкриває QR-модалку замість переходу за посиланням.
	 */
	handleContactClick(event: MouseEvent, channelId?: string): boolean {
		if (!this.shouldInterceptChannel(channelId)) return false;
		if (
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			(event.button !== undefined && event.button !== 0)
		) {
			return false;
		}
		event.preventDefault();
		event.stopPropagation();
		this.openModal();
		return true;
	}
}

export const standMode = new StandModeState();
