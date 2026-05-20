import { test, expect } from './fixtures';

test('clearing text out of a todo in edit deletes it', async ({ todoPage }) => {
  const TODO = 'This is a sample todo.';

  const { page } = todoPage;

  await test.step('Add a todo', async () => {
    await todoPage.addTodo(TODO);
    await expect(todoPage.todoItem(TODO)).toBeVisible();
  });

  await test.step('Clear its text in edit mode', async () => {
    await page.getByText(TODO, { exact: true }).dblclick();
    await page.getByRole('textbox', { name: 'Edit' }).fill('');
    await page.getByRole('textbox', { name: 'Edit' }).press('Enter');
  });

  await test.step('Confirm the todo is deleted and item count disappears', async () => {
    await expect(todoPage.todoItem(TODO)).not.toBeVisible();
    await expect(todoPage.itemCount).not.toBeVisible();
  });
});
