const { test, expect } = require('@playwright/test');

test.describe('Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should handle navigation elements', async ({ page }) => {
    // Look for common navigation elements
    const navSelectors = [
      'nav',
      '[role="navigation"]',
      '.nav',
      '.navbar',
      '.navigation',
      'header nav',
      '.header-nav'
    ];

    let navFound = false;
    for (const selector of navSelectors) {
      const navElement = page.locator(selector).first();
      if (await navElement.count() > 0) {
        await expect(navElement).toBeVisible({ timeout: 10000 });
        navFound = true;
        break;
      }
    }

    // If no nav found, check for any clickable links
    if (!navFound) {
      const links = page.locator('a[href]');
      const linkCount = await links.count();
      console.log(`Found ${linkCount} links on the page`);
    }
  });

  test('should handle link interactions', async ({ page }) => {
    // Find all links on the page
    const links = page.locator('a[href]');
    const linkCount = await links.count();
    
    if (linkCount > 0) {
      // Test first few links (limit to avoid long test times)
      const testLimit = Math.min(linkCount, 3);
      
      for (let i = 0; i < testLimit; i++) {
        const link = links.nth(i);
        const href = await link.getAttribute('href');
        
        if (href && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          // Verify link is visible and clickable
          await expect(link).toBeVisible({ timeout: 10000 });
          
          // Check if link is internal or external
          if (href.startsWith('/') || href.includes('localhost:3000')) {
            // Internal link - can test navigation
            await link.hover();
            await page.waitForTimeout(500);
          }
        }
      }
    }
  });

  test('should handle browser navigation', async ({ page }) => {
    const initialUrl = page.url();
    
    // Test browser back/forward if possible
    await page.goBack();
    await page.waitForTimeout(1000);
    
    await page.goForward();
    await page.waitForTimeout(1000);
    
    // Should return to original page
    expect(page.url()).toBe(initialUrl);
  });

  test('should handle menu interactions', async ({ page }) => {
    // Look for common menu triggers
    const menuSelectors = [
      '[aria-label*="menu"]',
      '.menu-toggle',
      '.hamburger',
      '.menu-button',
      'button[aria-expanded]',
      '[data-toggle="menu"]'
    ];

    for (const selector of menuSelectors) {
      const menuTrigger = page.locator(selector).first();
      if (await menuTrigger.count() > 0) {
        await expect(menuTrigger).toBeVisible({ timeout: 10000 });
        
        // Try to interact with menu
        await menuTrigger.click({ timeout: 5000 });
        await page.waitForTimeout(1000);
        
        // Click again to close if it's a toggle
        await menuTrigger.click({ timeout: 5000 });
        await page.waitForTimeout(500);
        break;
      }
    }
  });
});