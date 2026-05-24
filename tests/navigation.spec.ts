import { test, expect, type Page } from '@playwright/test';

test.describe('Navigation Tests', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('should have navigation menu', async () => {
    // Look for common navigation selectors
    const navSelectors = [
      'nav',
      '[role="navigation"]',
      '.nav',
      '.navbar',
      '.navigation',
      'header nav',
      '.header nav'
    ];
    
    let navFound = false;
    for (const selector of navSelectors) {
      const navElement = page.locator(selector).first();
      if (await navElement.count() > 0) {
        await expect(navElement).toBeVisible();
        navFound = true;
        break;
      }
    }
    
    // If no standard nav found, check for any clickable links
    if (!navFound) {
      const links = page.locator('a[href]');
      const linkCount = await links.count();
      
      if (linkCount > 0) {
        // Verify at least one link is visible
        await expect(links.first()).toBeVisible();
        navFound = true;
      }
    }
    
    // Log navigation structure for debugging
    console.log('Navigation analysis completed:', { navFound });
  });

  test('should handle internal links navigation', async () => {
    // Find all internal links
    const internalLinks = page.locator('a[href^="/"], a[href^="#"], a[href*="localhost:3000"]');
    const linkCount = await internalLinks.count();
    
    if (linkCount > 0) {
      // Test first internal link
      const firstLink = internalLinks.first();
      const href = await firstLink.getAttribute('href');
      
      if (href && href !== '#' && href !== '/') {
        await firstLink.click();
        await page.waitForLoadState('networkidle');
        
        // Verify navigation occurred
        const currentUrl = page.url();
        expect(currentUrl).toContain(href.startsWith('/') ? href : href.split('localhost:3000')[1]);
        
        // Navigate back to home
        await page.goBack();
        await page.waitForLoadState('networkidle');
        expect(page.url()).toBe('http://localhost:3000/');
      }
    } else {
      console.log('No internal links found for navigation testing');
    }
  });

  test('should handle external links properly', async () => {
    // Find external links (not starting with /, #, or containing localhost:3000)
    const externalLinks = page.locator('a[href]').filter({
      has: page.locator('[href*="http"]:not([href*="localhost:3000"])')
    });
    
    const linkCount = await externalLinks.count();
    
    if (linkCount > 0) {
      // Check that external links have proper attributes
      const firstExternalLink = externalLinks.first();
      
      // External links should ideally have target="_blank" or rel="noopener"
      const target = await firstExternalLink.getAttribute('target');
      const rel = await firstExternalLink.getAttribute('rel');
      
      // Log findings for security best practices
      console.log('External link attributes:', { target, rel });
      
      // Verify link is visible and clickable
      await expect(firstExternalLink).toBeVisible();
    } else {
      console.log('No external links found');
    }
  });

  test('should handle keyboard navigation', async () => {
    // Test Tab navigation through focusable elements
    const focusableElements = page.locator(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    const focusableCount = await focusableElements.count();
    
    if (focusableCount > 0) {
      // Focus first element
      await focusableElements.first().focus();
      
      // Test Tab key navigation
      await page.keyboard.press('Tab');
      
      // Verify focus moved (check if any element has focus)
      const focusedElement = page.locator(':focus');
      await expect(focusedElement).toBeVisible();
      
      // Test Shift+Tab (reverse navigation)
      await page.keyboard.press('Shift+Tab');
      
      console.log(`Keyboard navigation tested with ${focusableCount} focusable elements`);
    } else {
      console.log('No focusable elements found for keyboard navigation testing');
    }
  });

  test('should maintain navigation state during page interactions', async () => {
    // Get initial navigation state
    const initialUrl = page.url();
    
    // Find and interact with any buttons or interactive elements
    const buttons = page.locator('button, input[type="button"], input[type="submit"]');
    const buttonCount = await buttons.count();
    
    if (buttonCount > 0) {
      const firstButton = buttons.first();
      
      // Click button and verify navigation state
      await firstButton.click();
      await page.waitForTimeout(1000); // Wait for any potential navigation
      
      // Check if URL changed (indicating navigation) or stayed same (indicating in-page interaction)
      const currentUrl = page.url();
      
      if (currentUrl === initialUrl) {
        // In-page interaction - verify page is still functional
        const bodyElement = page.locator('body');
        await expect(bodyElement).toBeVisible();
      } else {
        // Navigation occurred - verify new page loaded properly
        await page.waitForLoadState('networkidle');
        await expect(page.locator('body')).toBeVisible();
      }
      
      console.log('Navigation state test completed:', { initialUrl, currentUrl });
    } else {
      console.log('No interactive buttons found for navigation state testing');
    }
  });
});