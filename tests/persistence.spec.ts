import { test, expect } from './fixtures';
import { TodoPage } from './pages/todo-page';

test('work persists after closing and reopening a tab', async ({ context }) => {
  const TODO = 'Remember me after the tab closes.';

  let todo = new TodoPage(await context.newPage());

  await test.step('Add a todo in the first tab', async () => {
    await todo.goto();
    await todo.addTodo(TODO);
    await expect(todo.todoItem(TODO)).toBeVisible();
  });

  await test.step('Close the tab', async () => {
    await todo.page.close();
  });

  await test.step('Reopen the tab and confirm work is not lost', async () => {
    todo = new TodoPage(await context.newPage());
    await todo.goto();
    await expect(todo.todoItem(TODO)).toBeVisible();
  });
});
