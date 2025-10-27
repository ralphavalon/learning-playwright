// playwright.config.ts
import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  paths: ['./tests/acceptance/features/**/*.feature'],
  steps: ['tests/acceptance/stepDefinitions/**/*.js']
});

export default defineConfig({
  testDir,
  reporter: 'html',
  use: {
    headless: false,
    slowMo: 100, // Slows down actions for better visibility
    timeout: 10000 // Gives more time for each test
  }
});
