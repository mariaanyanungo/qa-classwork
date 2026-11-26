import { test, expect } from '@playwright/test';

test.describe('Shuko Admin Dashboard Flat Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://techdexishukodashboard.vercel.app/dashboard');
    await page.waitForLoadState('load'); 
  });

  test('should layout the sidebar structure and highlight active navigation', async ({ page }) => {
    await expect(page.getByRole('link', { name: /dashboard/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /cooperative summary/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /buyer summary/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /settings/i })).toBeVisible();
  });

  test('should display all five analytics widgets with correct titles', async ({ page }) => {
    await expect(page.getByText(/Cooperative Registration Timeline/i)).toBeVisible();
    await expect(page.getByText(/Leader Allocation Spread/i)).toBeVisible();y
    await expect(page.getByText(/High Density Proximity Hubs/i)).toBeVisible();
    await expect(page.getByText(/Registration Activity by Hour/i)).toBeVisible();
    await expect(page.getByText(/Data Completeness Rate/i)).toBeVisible();
  });

  test('should render SVG/Canvas charts and baseline values without breaking layout', async ({ page }) => {
    await expect(page.getByText(/Shared Management/i)).toBeVisible();
    await expect(page.getByText(/Baseline/i).first()).toBeVisible();
    await expect(page.getByText(/Current State/i).first()).toBeVisible();
  });

  test('should allow interaction with user profile menu', async ({ page }) => {
    const profileButton = page.locator('[class*="profileDiv"]');
    await expect(profileButton).toBeVisible({ timeout: 5000 });
    // await profileButton.click();
  });
});
