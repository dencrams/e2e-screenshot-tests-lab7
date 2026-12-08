const { test, expect } = require('@playwright/test');

// Тест 1. Сравнение скриншота всей страницы
test('Перевірка змін сторінки за скриншотом', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await expect(page).toHaveScreenshot('index-page.png', {
        fullPage: true
    });
});

// Тест 2. Сравнение скриншота отдельного элемента
test('Порівняння скриншота елемента', async ({ page }) => {
    await page.goto('http://localhost:3000');

    const element = page.locator('h1');

    await expect(element).toHaveScreenshot('index-page-element-h1.png');
});
