import { expect, test } from '@playwright/test';

test.describe('QR-система та режим стенда', () => {
	test('в основному меню 4 канали без кнопки QR, а натискання на Телефон відкриває QR на ПК', async ({
		page
	}) => {
		await page.goto('/');

		await expect(page.getByTestId('qr-open-btn')).toHaveCount(0);
		await expect(page.locator('.contact-links .link-item')).toHaveCount(4);

		const phoneLink = page.locator('.contact-links a[href^="tel:+380775010101"]');
		await expect(phoneLink).toBeVisible();
		await phoneLink.click();

		const overlay = page.getByTestId('qr-modal-overlay');
		await expect(overlay).toBeVisible();
		await expect(page.getByTestId('qr-code-container').locator('img')).toBeVisible();
		await expect(page.getByTestId('qr-phone-code-container').locator('img')).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(overlay).toBeHidden();
	});

	test('у режимі Авто (adaptive) Telegram/Instagram/карта ведуть напряму, ?stand=messengers знімає перехоплення Телефону, а ?stand=qr перехоплює всі', async ({
		page
	}) => {
		await page.goto('/');

		// Фіксуємо, чи перехоплено клік (e.defaultPrevented) у фазі спливання без реального переходу на зовнішні сайти
		await page.evaluate(() => {
			(window as unknown as Record<string, unknown>).__clickPrevented = [];
			document.addEventListener('click', (e) => {
				const target = e.target as HTMLElement | null;
				const link = target?.closest('a.link-item') as HTMLAnchorElement | null;
				if (!link) return;
				(
					(window as unknown as Record<string, unknown>).__clickPrevented as Array<{
						href: string | null;
						prevented: boolean;
					}>
				).push({ href: link.getAttribute('href'), prevented: e.defaultPrevented });
				e.preventDefault();
			});
		});

		await page.locator('.contact-links a.channel-telegram').click();
		await page.locator('.contact-links a[href*="instagram.com/vet.crew.hospital"]').click();
		await page.locator('.contact-links a[href*="maps.app.goo.gl"]').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeHidden();

		const recorded = await page.evaluate(
			() =>
				(window as unknown as Record<string, unknown>).__clickPrevented as Array<{
					href: string | null;
					prevented: boolean;
				}>
		);
		expect(recorded.map((r) => r.prevented)).toEqual([false, false, false]);

		// ?stand=messengers знімає перехоплення навіть із Телефону
		await page.goto('/?stand=messengers');
		await page.evaluate(() => {
			(window as unknown as Record<string, unknown>).__phonePrevented = null;
			document.addEventListener('click', (e) => {
				const link = (e.target as HTMLElement | null)?.closest('a[href^="tel:+380775010101"]');
				if (!link) return;
				(window as unknown as Record<string, unknown>).__phonePrevented = e.defaultPrevented;
				e.preventDefault();
			});
		});
		await page.locator('.contact-links a[href^="tel:+380775010101"]').click();
		expect(
			await page.evaluate(() => (window as unknown as Record<string, unknown>).__phonePrevented)
		).toBe(false);
		await expect(page.getByTestId('qr-modal-overlay')).toBeHidden();

		// ?stand=qr перехоплює всі канали, включно з Telegram
		await page.goto('/?stand=qr');
		await page.locator('.contact-links a.channel-telegram').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeVisible();
		await page.getByTestId('qr-modal-close-btn').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeHidden();
	});
});
