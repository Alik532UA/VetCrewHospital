import type { Lang } from '$lib/controllers/lang.svelte';
import type { ContactMode } from '$lib/services/standMode.svelte';

export interface QrStrings {
	title: string;
	subtitle: string;
	messengersLabel: string;
	close: string;
	modeLabel: string;
	modeOptions: Record<ContactMode, string>;
	modeHints: Record<ContactMode, string>;
	qrIconLabel: string;
	qrSublabel: string;
}

const uk: QrStrings = {
	title: 'Відкрити на іншому пристрої',
	subtitle:
		'Відскануйте QR-код камерою іншого пристрою, щоб відкрити сайт і зв’язатися з госпіталем у зручному каналі',
	messengersLabel: 'Або зв’яжіться із цього пристрою',
	close: 'Закрити',
	modeLabel: 'Режим кнопок зв’язку',
	modeOptions: {
		messengers: 'Месенджери',
		adaptive: 'Авто',
		qr: 'QR-код'
	},
	modeHints: {
		messengers: 'На всіх пристроях спочатку відкриваються канали зв’язку та кнопка QR',
		adaptive: 'На комп’ютері одразу відкривається QR-код, на телефоні — канали зв’язку',
		qr: 'На всіх пристроях одразу відкривається QR-код (режим стенда)'
	},
	qrIconLabel: 'QR-код для іншого пристрою',
	qrSublabel: 'QR-код'
};

const en: QrStrings = {
	title: 'Open on another device',
	subtitle:
		'Scan the QR code with another device’s camera to open the site and contact the hospital via your preferred channel',
	messengersLabel: 'Or contact from this device',
	close: 'Close',
	modeLabel: 'Contact buttons mode',
	modeOptions: {
		messengers: 'Messengers',
		adaptive: 'Auto',
		qr: 'QR code'
	},
	modeHints: {
		messengers: 'Always opens contact channels first with a QR button on all devices',
		adaptive: 'Opens QR code first on desktop, contact channels on mobile',
		qr: 'Always opens QR code first on all devices (demo stand mode)'
	},
	qrIconLabel: 'QR code for another device',
	qrSublabel: 'QR code'
};

export function getQrStrings(lang: Lang): QrStrings {
	return lang === 'uk' ? uk : en;
}
