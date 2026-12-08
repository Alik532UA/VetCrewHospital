import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_PREFIX } from './storage';

vi.mock('$app/env', () => ({ browser: true }));

const FULL_KEY = `${STORAGE_PREFIX}standMode`;

function makeStorage(initial: Record<string, string> = {}): Storage {
	const store = new Map<string, string>(Object.entries(initial));
	return {
		get length() {
			return store.size;
		},
		clear: () => store.clear(),
		getItem: (k: string) => store.get(k) ?? null,
		key: (i: number) => [...store.keys()][i] ?? null,
		removeItem: (k: string) => {
			store.delete(k);
		},
		setItem: (k: string, v: string) => {
			store.set(k, v);
		}
	};
}

function stubBrowserGlobals(
	storage: Storage,
	{ coarse, width }: { coarse: boolean; width: number }
) {
	const matchMedia = vi.fn((query: string) => ({
		matches: query === '(pointer: coarse)' ? coarse : false,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn()
	}));
	const win = {
		localStorage: storage,
		matchMedia,
		innerWidth: width
	};
	vi.stubGlobal('localStorage', storage);
	vi.stubGlobal('matchMedia', matchMedia);
	vi.stubGlobal('innerWidth', width);
	vi.stubGlobal('window', win);
}

describe('standMode service', () => {
	let mockStorage: Storage;

	beforeEach(() => {
		vi.resetModules();
		mockStorage = makeStorage();
		stubBrowserGlobals(mockStorage, { coarse: false, width: 1280 });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('buildQrTargetUrl зберігає мову та публічні параметри, але прибирає службові', async () => {
		const { buildQrTargetUrl } = await import('./qrUrl');
		const cleaned = buildQrTargetUrl(
			'https://vet-crew-hospital.org/?lang=en&stand=qr&debug=1&hotkeys=off'
		);
		expect(cleaned).toBe('https://vet-crew-hospital.org/?lang=en');
	});

	it('buildQrTargetUrl повертає початковий рядок при невалідному URL', async () => {
		const { buildQrTargetUrl } = await import('./qrUrl');
		expect(buildQrTargetUrl('not-a-valid-url')).toBe('not-a-valid-url');
	});

	it('типовий режим adaptive: на ПК показує QR першим, на телефоні — канали зв’язку', async () => {
		const { standMode } = await import('./standMode.svelte');
		expect(standMode.mode).toBe('adaptive');
		expect(standMode.enabled).toBe(true);

		stubBrowserGlobals(mockStorage, { coarse: true, width: 390 });
		expect(standMode.enabled).toBe(false);

		stubBrowserGlobals(mockStorage, { coarse: false, width: 700 });
		expect(standMode.enabled).toBe(false);
	});

	it('відновлює збережений режим зі сховища (включно зі старими 1/0)', async () => {
		stubBrowserGlobals(makeStorage({ [FULL_KEY]: 'messengers' }), { coarse: false, width: 1280 });
		const mod1 = await import('./standMode.svelte');
		expect(mod1.standMode.mode).toBe('messengers');
		expect(mod1.standMode.enabled).toBe(false);

		vi.resetModules();
		stubBrowserGlobals(makeStorage({ [FULL_KEY]: '1' }), { coarse: true, width: 390 });
		const mod2 = await import('./standMode.svelte');
		expect(mod2.standMode.mode).toBe('qr');
		expect(mod2.standMode.enabled).toBe(true);
	});

	it('applyParam підтримує messengers, adaptive, qr, 1, 0 та ігнорує невідомі значення', async () => {
		const { standMode } = await import('./standMode.svelte');

		standMode.applyParam('messengers');
		expect(standMode.mode).toBe('messengers');
		expect(mockStorage.getItem(FULL_KEY)).toBe('messengers');

		standMode.applyParam('1');
		expect(standMode.mode).toBe('qr');
		expect(mockStorage.getItem(FULL_KEY)).toBe('qr');

		standMode.applyParam('adaptive');
		expect(standMode.mode).toBe('adaptive');
		expect(mockStorage.getItem(FULL_KEY)).toBe('adaptive');

		standMode.applyParam('0');
		expect(standMode.mode).toBe('messengers');

		standMode.applyParam('unknown');
		expect(standMode.mode).toBe('messengers');
	});

	it('handleContactClick у режимі adaptive перехоплює лише phone на ПК, а решту каналів пропускає напряму', async () => {
		const { standMode } = await import('./standMode.svelte');
		expect(standMode.mode).toBe('adaptive');

		const makeEvent = () =>
			({
				preventDefault: vi.fn(),
				stopPropagation: vi.fn()
			}) as unknown as MouseEvent;

		for (const ch of ['telegram', 'instagram', 'map'] as const) {
			const ev = makeEvent();
			expect(standMode.handleContactClick(ev, ch)).toBe(false);
			expect(ev.preventDefault).not.toHaveBeenCalled();
			expect(standMode.modalOpen).toBe(false);
		}

		const evPhoneDesktop = makeEvent();
		expect(standMode.handleContactClick(evPhoneDesktop, 'phone')).toBe(true);
		expect(evPhoneDesktop.preventDefault).toHaveBeenCalledTimes(1);
		expect(standMode.modalOpen).toBe(true);
		standMode.closeModal();

		// На мобільному/touch у adaptive навіть телефон відкривається напряму
		stubBrowserGlobals(mockStorage, { coarse: true, width: 390 });
		const evPhoneMobile = makeEvent();
		expect(standMode.handleContactClick(evPhoneMobile, 'phone')).toBe(false);
		expect(evPhoneMobile.preventDefault).not.toHaveBeenCalled();

		// У режимі messengers усе відкривається напряму
		stubBrowserGlobals(mockStorage, { coarse: false, width: 1280 });
		standMode.setMode('messengers');
		const evMessengers = makeEvent();
		expect(standMode.handleContactClick(evMessengers, 'phone')).toBe(false);
		expect(evMessengers.preventDefault).not.toHaveBeenCalled();

		// У режимі стенда (qr) перехоплюються всі канали
		standMode.setMode('qr');
		const evStand = makeEvent();
		expect(standMode.handleContactClick(evStand, 'telegram')).toBe(true);
		expect(evStand.preventDefault).toHaveBeenCalledTimes(1);
		expect(standMode.modalOpen).toBe(true);

		standMode.closeModal();
		expect(standMode.modalOpen).toBe(false);
	});
});
