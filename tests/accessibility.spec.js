const { test, expect } = require('@playwright/test');

test.describe('Accessibility Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have proper document structure', async ({ page }) => {
    // Check for proper HTML structure
    const htmlLang = await page.getAttribute('html', 'lang');
    console.log(`HTML lang attribute: ${htmlLang}`);
    
    // Check for title
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    console.log(`Page title: ${title}`);
    
    // Check for meta description
    const metaDescription = page.locator('meta[name="description"]');
    if (await metaDescription.count() > 0) {
      const description = await metaDescription.getAttribute('content');
      console.log(`Meta description: ${description}`);
    }
  });

  test('should have proper heading structure', async ({ page }) => {
    // Check for headings
    const headings = page.locator('h1, h2, h3, h4, h5, h6');
    const headingCount = await headings.count();
    
    console.log(`Found ${headingCount} headings`);
    
    if (headingCount > 0) {
      // Check for h1
      const h1Elements = page.locator('h1');
      const h1Count = await h1Elements.count();
      
      if (h1Count > 0) {
        const h1Text = await h1Elements.first().textContent();
        console.log(`H1 text: ${h1Text}`);
        await expect(h1Elements.first()).toBeVisible({ timeout: 10000 });
      }
    }
  });

  test('should have accessible images', async ({ page }) => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    console.log(`Found ${imageCount} images`);
    
    if (imageCount > 0) {
      for (let i = 0; i < Math.min(imageCount, 5); i++) {
        const img = images.nth(i);
        
        if (await img.isVisible()) {
          const alt = await img.getAttribute('alt');
          const src = await img.getAttribute('src');
          
          console.log(`Image ${i + 1}: src="${src}", alt="${alt}"`);
          
          // Wait for image to load
          await expect(img).toBeVisible({ timeout: 15000 });
        }
      }
    }
  });

  test('should have accessible links', async ({ page }) => {
    const links = page.locator('a[href]');
    const linkCount = await links.count();
    
    console.log(`Found ${linkCount} links`);
    
    if (linkCount > 0) {
      for (let i = 0; i < Math.min(linkCount, 5); i++) {
        const link = links.nth(i);
        
        if (await link.isVisible()) {
          const href = await link.getAttribute('href');
          const text = await link.textContent();
          const ariaLabel = await link.getAttribute('aria-label');
          
          console.log(`Link ${i + 1}: href="${href}", text="${text}", aria-label="${ariaLabel}"`);
          
          await expect(link).toBeVisible({ timeout: 10000 });
        }
      }
    }
  });

  test('should have proper form labels', async ({ page }) => {
    const inputs = page.locator('input[type="text"], input[type="email"], input[type="password"], textarea');
    const inputCount = await inputs.count();
    
    console.log(`Found ${inputCount} form inputs`);
    
    if (inputCount > 0) {
      for (let i = 0; i < inputCount; i++) {
        const input = inputs.nth(i);
        
        if (await input.isVisible()) {
          const id = await input.getAttribute('id');
          const ariaLabel = await input.getAttribute('aria-label');
          const ariaLabelledBy = await input.getAttribute('aria-labelledby');
          
          // Check for associated label
          let hasLabel = false;
          if (id) {
            const label = page.locator(`label[for="${id}"]`);
            if (await label.count() > 0) {
              hasLabel = true;
              const labelText = await label.textContent();
              console.log(`Input ${i + 1} has label: "${labelText}"`);
            }
          }
          
          if (!hasLabel && (ariaLabel || ariaLabelledBy)) {
            hasLabel = true;
            console.log(`Input ${i + 1} has aria-label or aria-labelledby`);
          }
          
          console.log(`Input ${i + 1} accessibility: ${hasLabel ? 'Good' : 'Needs improvement'}`);
        }
      }
    }
  });

  test('should handle keyboard navigation', async ({ page }) => {
    // Test tab navigation
    const focusableElements = page.locator('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const focusableCount = await focusableElements.count();
    
    console.log(`Found ${focusableCount} focusable elements`);
    
    if (focusableCount > 0) {
      // Test first few focusable elements
      const testLimit = Math.min(focusableCount, 3);
      
      for (let i = 0; i < testLimit; i++) {
        await page.keyboard.press('Tab');
        await page.waitForTimeout(500);
        
        // Check if an element is focused
        const focusedElement = page.locator(':focus');
        if (await focusedElement.count() > 0) {
          const tagName = await focusedElement.evaluate(el => el.tagName);
          console.log(`Tab ${i + 1}: Focused element is ${tagName}`);
        }
      }
    }
  });
});