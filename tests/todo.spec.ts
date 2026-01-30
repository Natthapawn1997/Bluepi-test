import { test, expect } from '@playwright/test';

test('TC-1 verify ui elements', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/');
  await expect(page).toHaveTitle(/To-Do List/);
  await expect(page.getByRole('link', { name: 'Add Item' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'To-Do Tasks' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Completed' })).toBeVisible();
  await expect(page.locator('#new-task')).toBeVisible();
  await expect(page.getByRole('button', { name: 'add' })).toBeVisible();
});

test('TC-2 verify add item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/');
  await page.getByRole('link', { name: 'Add Item' }).click();
  await page.locator('#new-task').click();
  await page.locator('#new-task').fill('first item');
  await page.getByRole('button', { name: 'add' }).click();
  await expect(page.getByText('first item')).toBeVisible();
});

test('TC-3 verify delete item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/');
  await page.getByRole('link', { name: 'Add Item' }).click();
  await page.locator('#new-task').click();
  await page.locator('#new-task').fill('first item');
  await page.getByRole('button', { name: 'add' }).click();
  await expect(page.getByText('first item')).toBeVisible();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByText('first item')).not.toBeVisible();
});

test('TC-4 verify completed item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/');
  await page.getByRole('link', { name: 'Add Item' }).click();
  await page.locator('#new-task').click();
  await page.locator('#new-task').fill('first item');
  await page.getByRole('button', { name: 'add' }).click();
  await expect(page.getByText('first item')).toBeVisible();
  await page.locator('input[type="checkbox"]').click();
  await expect(page.getByText('donefirst item')).toBeVisible();
});