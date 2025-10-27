// tests/acceptance/stepDefinitions/TodoPage.ts
import { Page } from '@playwright/test';
import { Given, When, Then } from 'playwright-bdd/decorators';

// Step definitions at file level
Given('I am on the Todo page', async ({ page }) => {
  await page.goto('https://your-todo-app.com');
  // Add any additional setup needed
});

When('I create a new todo item with text {string}', async ({ page }, arg) => {
  await page.getByPlaceholder('What needs to be done?').fill(arg);
  await page.getByPlaceholder('What needs to be done?').press('Enter');
});

Then('I should see the following todo items:', async ({ page }, dataTable) => {
  const items = await page.locator('.todo-item').allTextContents();
  expect(items).toEqual(dataTable.raw().map(row => row[0]));
});

// Keep the TodoPage class for shared functionality
export class TodoPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Add any shared utility methods here
}
