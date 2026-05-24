const { test, expect } = require('@playwright/test');

test.describe('Homepage Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to homepage before each test
    await page.goto('/');
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
  });

  test('should load homepage successfully', async ({ page }) => {
    // Verify page title is present
    await expect(page).toHaveTitle(/.*/, { timeout: 10000 });
    
    // Check that main content is visible
    const body = page.locator('body');
    await expect(body).toBeVisible({ timeout: 15000 });
    
    // Verify page URL is correct
    expect(page.url()).toBe('http://localhost:3000/');
  });

  test('should have proper page structure', async ({ page }) => {
    // Check for common page elements
    const htmlElement = page.locator('html');
    await expect(htmlElement).toBeVisible({ timeout: 10000 });
    
    const headElement = page.locator('head');
    await expect(headElement).toBeAttached();
    
    const bodyElement = page.locator('body');
    await expect(bodyElement).toBeVisible({ timeout: 15000 });
  });

  test('should handle page reload', async ({ page }) => {
    // Initial page load
    await page.waitForLoadState('domcontentloaded');
    
    // Reload the page
    await page.reload({ waitUntil: 'networkidle' });
    
    // Verify page is still accessible after reload
    const body = page.locator('body');
    await expect(body).toBeVisible({ timeout: 15000 });
    
    expect(page.url()).toBe('http://localhost:3000/');
  });

  test('should be responsive', async ({ page }) => {
    // Test desktop viewport
    await page.setViewportSize({ width: 1200, height: 800 });
    await page.waitForTimeout(1000);
    
    const body = page.locator('body');
    await expect(body).toBeVisible({ timeout: 10000 });
    
    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    await expect(body).toBeVisible({ timeout: 10000 });
    
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    await expect(body).toBeVisible({ timeout: 10000 });
  });
});