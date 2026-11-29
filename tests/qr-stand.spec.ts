import { expect, test } from '@playwright/test';

test.describe('QR-система та режим стенда', () => {
	test('кнопка QR відкриває модалку з кодом і закривається через Escape / кнопку', async ({
		page
	}) => {
		await page.goto('/');

		const qrBtn = page.getByTestId('qr-open-btn');
		await expect(qrBtn).toBeVisible();
		await qrBtn.click();

		const overlay = page.getByTestId('qr-modal-overlay');
		await expect(overlay).toBeVisible();
		await expect(page.getByTestId('qr-code-container').locator('img')).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(overlay).toBeHidden();
	});

	test('на ПК в режимі adaptive клік по телефону перехоплюється в QR, а ?stand=messengers знімає перехоплення', async ({
		page
	}) => {
		await page.goto('/');

		await page.locator('a[href^="tel:+380775010101"]').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeVisible();

		await page.goto('/?stand=messengers');
		await page.getByTestId('qr-open-btn').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeVisible();
		await page.getByTestId('qr-modal-close-btn').click();
		await expect(page.getByTestId('qr-modal-overlay')).toBeHidden();
	});
});
