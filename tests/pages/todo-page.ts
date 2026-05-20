import { type Page, type Locator } from '@playwright/test';

const TODOMVC_URL = 'https://demo.playwright.dev/todomvc/#/';

/**
 * Page object for the TodoMVC demo app. Holds shared locators and actions;
 * assertions stay in the specs. Takes a `page` in the constructor so it works
 * for both single-page tests and multi-page flows (e.g. persistence).
 */
export class TodoPage {
  readonly newTodo: Locator;
  readonly itemCount: Locator;
  readonly toggleAll: Locator;

  constructor(public readonly page: Page) {
    this.newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
    this.itemCount = page.getByText(/\d+ items? left/);
    this.toggleAll = page.getByLabel('Mark all as complete');
  }

  async goto() {
    await this.page.goto(TODOMVC_URL);
  }

  async addTodo(text: string) {
    await this.newTodo.fill(text);
    await this.newTodo.press('Enter');
  }

  todoItem(text: string) {
    return this.page.getByRole('listitem').filter({ hasText: text });
  }
}
