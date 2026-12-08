import type { Lang } from '#lib/controllers/lang.svelte.ts';
import type { ContactMode } from '#lib/services/standMode.svelte.ts';

export interface QrStrings {
	title: string;
	subtitle: string;
	siteQrLabel: string;
	phoneQrLabel: string;
	messengersLabel: string;
	close: string;
	modeLabel: string;
	modeOptions: Record<ContactMode, string>;
	modeHints: Record<ContactMode, string>;
}

const uk: QrStrings = {
	title: 'Відкрити на іншому пристрої',
	subtitle:
		'Відскануйте QR-код камерою іншого пристрою, щоб відкрити сайт або одразу зателефонувати до госпіталю',
	siteQrLabel: 'Сайт',
	phoneQrLabel: 'Телефон',
	messengersLabel: 'Або зв’яжіться із цього пристрою',
	close: 'Закрити',
	modeLabel: 'Режим кнопок зв’язку',
	modeOptions: {
		messengers: 'Месенджери',
		adaptive: 'Авто',
		qr: 'QR-код'
	},
	modeHints: {
		messengers: 'На всіх пристроях усі канали зв’язку відкриваються напряму',
		adaptive:
			'На комп’ютері QR-код відкривається при натисканні на «Подзвонити», інші кнопки ведуть напряму',
		qr: 'На всіх пристроях усі кнопки відкривають QR-код (режим стенда)'
	}
};

const en: QrStrings = {
	title: 'Open on another device',
	subtitle:
		'Scan a QR code with another device’s camera to open the website or call the hospital directly',
	siteQrLabel: 'Website',
	phoneQrLabel: 'Phone',
	messengersLabel: 'Or contact from this device',
	close: 'Close',
	modeLabel: 'Contact buttons mode',
	modeOptions: {
		messengers: 'Messengers',
		adaptive: 'Auto',
		qr: 'QR code'
	},
	modeHints: {
		messengers: 'All contact channels open directly on every device',
		adaptive: 'On desktop, clicking “Call” opens QR while other channels open directly',
		qr: 'All contact buttons open the QR code on every device (demo stand mode)'
	}
};

export function getQrStrings(lang: Lang): QrStrings {
	return lang === 'uk' ? uk : en;
}
