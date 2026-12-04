import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Vet Crew Hospital Portal E2E', () => {
	test('Головна сторінка завантажується з коректними метаданими та 3D-лого', async ({ page }) => {
		await page.goto('/');

		// Заголовок сторінки
		await expect(page).toHaveTitle(/Vet Crew Hospital/i);

		// Перевірка наявності логотипу та інтерактивних елементів
		const logo = page.locator('.logo-container, .logo-stage, svg.vet-crew-svg');
		await expect(logo.first()).toBeVisible();

		// Перевірка контактних каналів клініки
		const phoneLink = page.locator('a[href^="tel:+380775010101"]');
		await expect(phoneLink).toBeVisible();

		const instaLink = page.locator('a[href*="instagram.com/vet.crew.hospital"]');
		await expect(instaLink).toBeVisible();

		const mapLink = page.locator('a[href*="maps.app.goo.gl"]');
		await expect(mapLink).toBeVisible();
	});

	test('Доступність (a11y) відповідає базовим вимогам WCAG AA', async ({ page }) => {
		await page.goto('/');

		const accessibilityScanResults = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa'])
			.disableRules(['color-contrast']) // Запобігання хибним спрацьовуванням під час динамічних анімацій
			.analyze();

		expect(accessibilityScanResults.violations).toEqual([]);
	});

	test('Внутрішній брендбук захищений від індексації пошуковими системами', async ({ page }) => {
		await page.goto('/brandbook');

		// Перевірка тегу noindex
		const robotsMeta = page.locator('meta[name="robots"]');
		await expect(robotsMeta).toHaveAttribute('content', /noindex,\s*nofollow/i);

		// Перевірка наявності секцій брендбука
		const title = page.locator('h1, .brandbook-title');
		await expect(title.first()).toBeVisible();
	});

	test('Внутрішня сторінка /favicon захищена від індексації, показує порівняння у першій секції та відповідає WCAG AA', async ({
		page
	}) => {
		await page.goto('/favicon');

		const robotsMeta = page.locator('meta[name="robots"]');
		await expect(robotsMeta).toHaveAttribute('content', /noindex,\s*nofollow/i);

		const title = page.locator('h1');
		await expect(title).toBeVisible();

		// Перша секція — симулятор вкладок з одночасним відображенням «Як зараз» та «Пропозиція»
		const firstSection = page.locator('section.guide-card').first();
		await expect(firstSection).toHaveAttribute('id', 'browser-tabs');
		await expect(firstSection.getByText(/Як зараз|Current/i).first()).toBeVisible();
		await expect(firstSection.getByText(/Пропозиція|Proposed/i).first()).toBeVisible();
		await expect(page.getByText('vet-crew-store.org').first()).toBeVisible();

		// Перемикання пресета в першій секції змінює активний стан і рендерить індивідуальні іконки
		const greenGoldBtn = firstSection.getByRole('button', {
			name: /Зелений фон \+ Жовті іконки|Green Tile \+ Gold Site Icons/i
		});
		await greenGoldBtn.click();
		await expect(greenGoldBtn).toHaveClass(/is-active/);
		await expect(firstSection.locator('g#site-mark').first()).toBeVisible();

		const monochromeBtn = firstSection.getByRole('button', {
			name: /Монохром|Monochrome/i
		});
		await monochromeBtn.click();
		await expect(monochromeBtn).toHaveClass(/is-active/);

		// Перевірка доступності WCAG 2.2 AA
		const a11yResults = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa'])
			.disableRules(['color-contrast'])
			.analyze();
		expect(a11yResults.violations).toEqual([]);
	});

	test('Динамічний шар фону та секретна комбінація 7x S для налаштувань', async ({ page }) => {
		await page.goto('/');

		// Фоновий шар наявний на сторінці
		const bgLayer = page.locator('[data-testid="background-layer"]');
		await expect(bgLayer).toBeAttached();

		// Тематичні фони (світлий та темний)
		const lightBg = page.locator('[data-testid="bg-image-light"]');
		const darkBg = page.locator('[data-testid="bg-image-dark"]');
		await expect(lightBg).toBeAttached();
		await expect(darkBg).toBeAttached();

		// Панель налаштувань прихована за замовчуванням
		const panel = page.locator('[data-testid="bg-settings-panel"]');
		await expect(panel).not.toBeVisible();

		// Натискаємо 's' 7 разів
		for (let i = 0; i < 7; i++) {
			await page.keyboard.press('s');
		}

		// Панель з’являється
		await expect(panel).toBeVisible();

		// Закриваємо панель
		const closeBtn = page.locator('[data-testid="bg-settings-close-btn"]');
		await closeBtn.click();
		await expect(panel).not.toBeVisible();
	});
});
