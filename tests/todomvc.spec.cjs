const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://todomvc.com/examples/react/dist/';

test.describe('TodoMVC — E2E тесты', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('TC-01 | Страница загружается', async ({ page }) => {
    await expect(page).toHaveTitle(/TodoMVC/);
    await expect(page.locator('.new-todo')).toBeVisible();
  });

  test('TC-02 | Добавление новой задачи', async ({ page }) => {
    await page.locator('.new-todo').fill('Купить молоко');
    await page.keyboard.press('Enter');
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li label')).toHaveText('Купить молоко');
  });

  test('TC-03 | Добавление нескольких задач', async ({ page }) => {
    const tasks = ['Задача 1', 'Задача 2', 'Задача 3'];
    for (const task of tasks) {
      await page.locator('.new-todo').fill(task);
      await page.keyboard.press('Enter');
    }
    await expect(page.locator('.todo-list li')).toHaveCount(3);
  });

  test('TC-04 | Отметить задачу выполненной', async ({ page }) => {
    await page.locator('.new-todo').fill('Тестовая задача');
    await page.keyboard.press('Enter');
    await page.locator('.todo-list li .toggle').click();
    await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
  });

  test('TC-05 | Удаление задачи', async ({ page }) => {
    await page.locator('.new-todo').fill('Удалить меня');
    await page.keyboard.press('Enter');
    await page.locator('.todo-list li').hover();
    await page.locator('.todo-list li .destroy').click();
    await expect(page.locator('.todo-list li')).toHaveCount(0);
  });

  test('TC-06 | Счётчик оставшихся задач', async ({ page }) => {
  await page.locator('.new-todo').fill('Задача 1');
  await page.keyboard.press('Enter');
  await page.locator('.new-todo').fill('Задача 2');
  await page.keyboard.press('Enter');
  await expect(page.locator('.todo-count')).toContainText('2');
  await page.locator('.todo-list li .toggle').first().click();
  await expect(page.locator('.todo-count')).toContainText('1');
});

  test('TC-07 | Фильтр Active показывает только активные', async ({ page }) => {
    await page.locator('.new-todo').fill('Активная');
    await page.keyboard.press('Enter');
    await page.locator('.new-todo').fill('Выполненная');
    await page.keyboard.press('Enter');
    await page.locator('.todo-list li .toggle').last().click();
    await page.locator('a[href="#/active"]').click();
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li label')).toHaveText('Активная');
  });

  test('TC-08 | Фильтр Completed показывает выполненные', async ({ page }) => {
    await page.locator('.new-todo').fill('Активная');
    await page.keyboard.press('Enter');
    await page.locator('.new-todo').fill('Выполненная');
    await page.keyboard.press('Enter');
    await page.locator('.todo-list li .toggle').last().click();
    await page.locator('a[href="#/completed"]').click();
    await expect(page.locator('.todo-list li')).toHaveCount(1);
    await expect(page.locator('.todo-list li label')).toHaveText('Выполненная');
  });

  test('TC-09 | Очистить выполненные задачи', async ({ page }) => {
    await page.locator('.new-todo').fill('Задача 1');
    await page.keyboard.press('Enter');
    await page.locator('.new-todo').fill('Задача 2');
    await page.keyboard.press('Enter');
    await page.locator('.todo-list li .toggle').first().click();
    await page.locator('.clear-completed').click();
    await expect(page.locator('.todo-list li')).toHaveCount(1);
  });

  test('TC-10 | Отметить все задачи выполненными', async ({ page }) => {
    await page.locator('.new-todo').fill('Задача 1');
    await page.keyboard.press('Enter');
    await page.locator('.new-todo').fill('Задача 2');
    await page.keyboard.press('Enter');
    await page.locator('#toggle-all').click();
    const items = page.locator('.todo-list li');
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      await expect(items.nth(i)).toHaveClass(/completed/);
    }
  });

});
