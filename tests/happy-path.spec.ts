import { test, expect } from '@playwright/test';

test('happy path', async ({ page }) => {
  const FIRST = 'First todo.';
  const SECOND = 'Second todo.';
  const SECOND_EDITED = 'Second todo. Edited.';
  const THIRD = 'Third todo straight from second todo.';

  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  const todoItem = (text: string) => page.getByRole('listitem').filter({ hasText: text });

  const addTodo = async (text: string) => {
    await newTodo.fill(text);
    await newTodo.press('Enter');
  };

  await test.step('Load page with empty input', async () => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    await expect(newTodo).toBeVisible();
  });

  await test.step('Add a todo', async () => {
    await addTodo(FIRST);
    await expect(todoItem(FIRST)).toBeVisible();
    await addTodo(SECOND);
  });

  await test.step('Add third todo straight from second', async () => {
    await page.keyboard.type(THIRD);
    await page.keyboard.press('Enter');
    await expect(todoItem(THIRD)).toBeVisible();
  });

  await test.step('Edit a todo', async () => {
    await page.getByText(SECOND, { exact: true }).dblclick();
    await page.getByRole('textbox', { name: 'Edit' }).fill(SECOND_EDITED);
    await page.getByRole('textbox', { name: 'Edit' }).press('Enter');
    await expect(todoItem(SECOND_EDITED)).toBeVisible();
  });

  await test.step('Mark a todo as done', async () => {
    await todoItem(FIRST).getByLabel('Toggle Todo').check();
    await expect(todoItem(FIRST)).toBeVisible();
  });

  await test.step('Filter by active', async () => {
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(todoItem(FIRST)).not.toBeVisible();
    await expect(todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoItem(THIRD)).toBeVisible();
  });

  await test.step('Filter by completed', async () => {
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoItem(FIRST)).toBeVisible();
    await expect(todoItem(SECOND_EDITED)).not.toBeVisible();
    await expect(todoItem(THIRD)).not.toBeVisible();
  });

  await test.step('Show all again', async () => {
    await page.getByRole('link', { name: 'All' }).click();
    await expect(todoItem(FIRST)).toBeVisible();
    await expect(todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoItem(THIRD)).toBeVisible();
  });

  await test.step('Clear only completed todos', async () => {
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await expect(todoItem(FIRST)).not.toBeVisible();
    await expect(todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoItem(THIRD)).toBeVisible();
  });
});
