import { test, expect } from './fixtures';

test('an empty todo cannot be added', async ({ todoPage }) => {
  const { page } = todoPage;

  await test.step('Pressing Enter with an empty input adds nothing', async () => {
    await todoPage.newTodo.press('Enter');
    await expect(page.getByRole('listitem')).toHaveCount(0);
    await expect(todoPage.itemCount).not.toBeVisible();
  });

  await test.step('A whitespace-only todo is not added', async () => {
    await todoPage.addTodo('   ');
    await expect(page.getByRole('listitem')).toHaveCount(0);
    await expect(todoPage.itemCount).not.toBeVisible();
  });
});
