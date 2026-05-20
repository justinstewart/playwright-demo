import { test, expect } from './fixtures';

test('happy path', async ({ todoPage }) => {
  const FIRST = 'First todo.';
  const SECOND = 'Second todo.';
  const SECOND_EDITED = 'Second todo. Edited.';
  const THIRD = 'Third todo straight from second todo.';

  const { page } = todoPage;

  await test.step('Load page with empty input', async () => {
    await expect(todoPage.newTodo).toBeVisible();
  });

  await test.step('Add a todo', async () => {
    await todoPage.addTodo(FIRST);
    await expect(todoPage.todoItem(FIRST)).toBeVisible();
    await todoPage.addTodo(SECOND);
  });

  await test.step('Add third todo straight from second', async () => {
    await page.keyboard.type(THIRD);
    await page.keyboard.press('Enter');
    await expect(todoPage.todoItem(THIRD)).toBeVisible();
  });

  await test.step('Edit a todo', async () => {
    await page.getByText(SECOND, { exact: true }).dblclick();
    await page.getByRole('textbox', { name: 'Edit' }).fill(SECOND_EDITED);
    await page.getByRole('textbox', { name: 'Edit' }).press('Enter');
    await expect(todoPage.todoItem(SECOND_EDITED)).toBeVisible();
  });

  await test.step('Mark a todo as done', async () => {
    await todoPage.todoItem(FIRST).getByLabel('Toggle Todo').check();
    await expect(todoPage.todoItem(FIRST)).toBeVisible();
  });

  await test.step('Filter by active', async () => {
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(todoPage.todoItem(FIRST)).not.toBeVisible();
    await expect(todoPage.todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoPage.todoItem(THIRD)).toBeVisible();
  });

  await test.step('Filter by completed', async () => {
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoPage.todoItem(FIRST)).toBeVisible();
    await expect(todoPage.todoItem(SECOND_EDITED)).not.toBeVisible();
    await expect(todoPage.todoItem(THIRD)).not.toBeVisible();
  });

  await test.step('Show all again', async () => {
    await page.getByRole('link', { name: 'All' }).click();
    await expect(todoPage.todoItem(FIRST)).toBeVisible();
    await expect(todoPage.todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoPage.todoItem(THIRD)).toBeVisible();
  });

  await test.step('Clear only completed todos', async () => {
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await expect(todoPage.todoItem(FIRST)).not.toBeVisible();
    await expect(todoPage.todoItem(SECOND_EDITED)).toBeVisible();
    await expect(todoPage.todoItem(THIRD)).toBeVisible();
  });
});
