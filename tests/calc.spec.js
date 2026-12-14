import { test, expect } from '@playwright/test';

const URL = process.env.URL || 'https://ad6660022-source.github.io/render-calculator/';

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});

test('Чек 1: Базовый расчёт (5 сек × 240 кадров = 20м 0с)', async ({ page }) => {
  await page.locator('#frameTime').fill('5');
  await page.locator('#totalFrames').fill('240');
  await page.getByRole('button', { name: 'Рассчитать время рендера' }).click();
  await expect(page.locator('#mainTime')).toHaveText('20м 0с');
  await expect(page.locator('#info')).toContainText('Быстрый рендер');
});

test('Чек 2: Деление на потоки (10 сек × 120 кадров / 2 потока = 10м 0с)', async ({ page }) => {
  await page.locator('#frameTime').fill('10');
  await page.locator('#totalFrames').fill('120');
  await page.locator('#threads').fill('2');
  await page.getByRole('button', { name: 'Рассчитать время рендера' }).click();
  await expect(page.locator('#mainTime')).toHaveText('10м 0с');
  await expect(page.locator('#info')).toContainText('/ 2 потоков');
});

test('Чек 3: Долгий рендер (100 сек × 1000 кадров → предупреждение)', async ({ page }) => {
  await page.locator('#frameTime').fill('100');
  await page.locator('#totalFrames').fill('1000');
  await page.getByRole('button', { name: 'Рассчитать время рендера' }).click();
  await expect(page.locator('#mainTime')).toHaveText('1д 3ч 46м 40с');
  await expect(page.locator('#info')).toContainText('Долгий рендер');
});

test('Чек 4: Пустые поля → срабатывает alert и блок результата скрыт', async ({ page }) => {
  let alertText = '';
  page.once('dialog', async (dialog) => {
    alertText = dialog.message();
    await dialog.accept();
  });
  await page.getByRole('button', { name: 'Рассчитать время рендера' }).click();
  expect(alertText).toContain('введите корректные значения');
  await expect(page.locator('#result')).toBeHidden();
});

test('Чек 5: Расчёт по нажатию Enter в поле ввода', async ({ page }) => {
  await page.locator('#frameTime').fill('2');
  await page.locator('#totalFrames').fill('30');
  await page.locator('#totalFrames').press('Enter');
  await expect(page.locator('#mainTime')).toHaveText('1м 0с');
});
