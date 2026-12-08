
const { test, expect } = require('@playwright/test');

// Тест 1. Проверка формы входа
test('Перевірка форми входу', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');

    await page.click('#loginButton');

    await expect(page.locator('#successMessage')).toBeVisible();
});

// Тест 2. Проверка заголовка страницы
test('Перевірка заголовка сторінки', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await expect(page).toHaveTitle(/Неправильний заголовок/);
});

// Тест 3. Проверка обязательных полей формы
test('Валідація обов’язкових полів форми', async ({ page }) => {
    await page.goto('http://localhost:3000');

    await page.click('#loginButton');

    const error = await page.evaluate(() => {
        return document.querySelector(':invalid');
    });

    expect(error).not.toBeNull();
});
