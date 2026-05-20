import { test, expect } from '@playwright/test';

test('work persists after closing and reopening a tab', async ({ context }) => {
  const TODO = 'Remember me after the tab closes.';

  const newTodoInput = (page: import('@playwright/test').Page) =>
    page.getByRole('textbox', { name: 'What needs to be done?' });
  const todoItem = (page: import('@playwright/test').Page, text: string) =>
    page.getByRole('listitem').filter({ hasText: text });

  let page = await context.newPage();

  await test.step('Add a todo in the first tab', async () => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    await newTodoInput(page).fill(TODO);
    await newTodoInput(page).press('Enter');
    await expect(todoItem(page, TODO)).toBeVisible();
  });

  await test.step('Close the tab', async () => {
    await page.close();
  });

  await test.step('Reopen the tab and confirm work is not lost', async () => {
    page = await context.newPage();
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    await expect(todoItem(page, TODO)).toBeVisible();
  });
});
