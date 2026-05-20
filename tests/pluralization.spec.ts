import { test, expect } from './fixtures';

test('todo item pluralization', async ({ todoPage }) => {
  await test.step('No items label before any todos exist', async () => {
    await expect(todoPage.newTodo).toBeVisible();
    await expect(todoPage.itemCount).not.toBeVisible();
  });

  await test.step('One active item says "1 item left", not "1 items left"', async () => {
    await todoPage.addTodo('First todo.');
    await expect(todoPage.page.getByText('1 item left')).toBeVisible();
    await expect(todoPage.page.getByText('1 items left')).not.toBeVisible();
  });

  await test.step('Two active items says "2 items left", not "2 item left"', async () => {
    await todoPage.addTodo('Second todo.');
    await expect(todoPage.page.getByText('2 items left')).toBeVisible();
    await expect(todoPage.page.getByText('2 item left')).not.toBeVisible();
  });

  await test.step('No active items says "0 items left", not "0 item left"', async () => {
    // Complete every todo so none remain active.
    await todoPage.toggleAll.check();
    await expect(todoPage.page.getByText('0 items left')).toBeVisible();
    await expect(todoPage.page.getByText('0 item left')).not.toBeVisible();
  });
});
