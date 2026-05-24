import { test, expect, type Page } from '@playwright/test';

test.describe('Homepage Tests', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('/');
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('should load homepage successfully', async () => {
    // Wait for page to load completely
    await page.waitForLoadState('networkidle');
    
    // Check page title
    await expect(page).toHaveTitle(/.*/);
    
    // Verify page URL
    expect(page.url()).toBe('http://localhost:3000/');
    
    // Take screenshot for visual verification
    await page.screenshot({ path: 'test-results/homepage-loaded.png' });
  });

  test('should have proper page structure', async () => {
    // Wait for page to be fully loaded
    await page.waitForLoadState('domcontentloaded');
    
    // Check for basic HTML structure
    const bodyElement = page.locator('body');
    await expect(bodyElement).toBeVisible();
    
    // Check if main content area exists
    const mainContent = page.locator('main, #main, .main, [role="main"]').first();
    if (await mainContent.count() > 0) {
      await expect(mainContent).toBeVisible();
    }
    
    // Verify no critical JavaScript errors
    const jsErrors: string[] = [];
    page.on('pageerror', (error) => {
      jsErrors.push(error.message);
    });
    
    await page.waitForTimeout(2000); // Wait for any async JS to execute
    expect(jsErrors).toHaveLength(0);
  });

  test('should be responsive on mobile viewport', async () => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Reload page with mobile viewport
    await page.reload();
    await page.waitForLoadState('networkidle');
    
    // Verify page is still accessible
    const bodyElement = page.locator('body');
    await expect(bodyElement).toBeVisible();
    
    // Check viewport meta tag exists for responsive design
    const viewportMeta = page.locator('meta[name="viewport"]');
    if (await viewportMeta.count() > 0) {
      const content = await viewportMeta.getAttribute('content');
      expect(content).toContain('width=device-width');
    }
    
    // Take mobile screenshot
    await page.screenshot({ path: 'test-results/homepage-mobile.png' });
  });

  test('should handle page refresh correctly', async () => {
    // Initial page load
    await page.waitForLoadState('networkidle');
    
    // Refresh the page
    await page.reload({ waitUntil: 'networkidle' });
    
    // Verify page still works after refresh
    const bodyElement = page.locator('body');
    await expect(bodyElement).toBeVisible();
    
    // Verify URL remains the same
    expect(page.url()).toBe('http://localhost:3000/');
  });
});