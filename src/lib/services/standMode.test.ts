import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_PREFIX } from './storage';

vi.mock('$app/environment', () => ({ browser: true }));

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

	it('handleContactClick перехоплює клік коли enabled=true', async () => {
		const { standMode } = await import('./standMode.svelte');
		standMode.setMode('messengers');

		const eventNormal = {
			preventDefault: vi.fn(),
			stopPropagation: vi.fn()
		} as unknown as MouseEvent;
		expect(standMode.handleContactClick(eventNormal)).toBe(false);
		expect(eventNormal.preventDefault).not.toHaveBeenCalled();

		standMode.setMode('qr');
		const eventStand = {
			preventDefault: vi.fn(),
			stopPropagation: vi.fn()
		} as unknown as MouseEvent;
		expect(standMode.handleContactClick(eventStand)).toBe(true);
		expect(eventStand.preventDefault).toHaveBeenCalledTimes(1);
		expect(eventStand.stopPropagation).toHaveBeenCalledTimes(1);
		expect(standMode.modalOpen).toBe(true);

		standMode.closeModal();
		expect(standMode.modalOpen).toBe(false);
	});
});
