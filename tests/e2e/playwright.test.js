const { test, expect } = require('@playwright/test');

// Тест 4. Проверка заголовка сайта
test('Перевірка заголовка сайту', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/);
});

// Тест 5. Проверка наличия меню навигации
test('Перевірка наявності меню навігації', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    const nav = page.locator('nav');

    await expect(nav.first()).toBeVisible();
});

// Тест 6. Проверка перехода по ссылке
test('Перевірка переходу за посиланням', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await page.getByRole('link', { name: 'Get started' }).first().click();

    await expect(page).toHaveURL(/docs\/intro/);
});
