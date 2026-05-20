import { test as base, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

/**
 * Extends the base test with a `todoPage` fixture that constructs a TodoPage
 * and navigates to the app. Use it for single-page specs. Multi-page specs
 * (e.g. persistence) should instantiate `new TodoPage(page)` directly instead.
 */
export const test = base.extend<{ todoPage: TodoPage }>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },
});

export { expect };
