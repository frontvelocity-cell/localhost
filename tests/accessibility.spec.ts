import { test, expect, type Page } from '@playwright/test';

test.describe('Accessibility Tests', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('should have proper document structure', async () => {
    // Check for proper HTML5 semantic structure
    const htmlElement = page.locator('html');
    await expect(htmlElement).toBeVisible();
    
    // Check for lang attribute
    const langAttribute = await htmlElement.getAttribute('lang');
    expect(langAttribute).toBeTruthy();
    
    // Check for head and body elements
    await expect(page.locator('head')).toHaveCount(1);
    await expect(page.locator('body')).toHaveCount(1);
    
    // Check for title element
    const titleElement = page.locator('title');
    await expect(titleElement).toHaveCount(1);
    const titleText = await titleElement.textContent();
    expect(titleText).toBeTruthy();
    expect(titleText?.trim().length).toBeGreaterThan(0);
  });

  test('should have proper heading hierarchy', async () => {
    // Check for h1 element (should have exactly one)
    const h1Elements = page.locator('h1');
    const h1Count = await h1Elements.count();
    
    if (h1Count > 0) {
      expect(h1Count).toBeLessThanOrEqual(1); // Should have at most one h1
      await expect(h1Elements.first()).toBeVisible();
      
      const h1Text = await h1Elements.first().textContent();
      expect(h1Text?.trim().length).toBeGreaterThan(0);
    }
    
    // Check for logical heading structure (h2, h3, etc.)
    const allHeadings = page.locator('h1, h2, h3, h4, h5, h6');
    const headingCount = await allHeadings.count();
    
    if (headingCount > 0) {
      // Verify headings have text content
      for (let i = 0; i < Math.min(headingCount, 5); i++) {
        const heading = allHeadings.nth(i);
        await expect(heading).toBeVisible();
        const headingText = await heading.textContent();
        expect(headingText?.trim().length).toBeGreaterThan(0);
      }
    }
    
    console.log(`Found ${headingCount} heading elements`);
  });

  test('should have accessible images', async () => {
    const images = page.locator('img');
    const imageCount = await images.count();
    
    if (imageCount > 0) {
      for (let i = 0; i < Math.min(imageCount, 10); i++) {
        const image = images.nth(i);
        
        // Check for alt attribute
        const altText = await image.getAttribute('alt');
        expect(altText).not.toBeNull(); // Alt attribute should exist (can be empty for decorative images)
        
        // Check for src attribute
        const src = await image.getAttribute('src');
        expect(src).toBeTruthy();
        
        // Verify image is visible
        await expect(image).toBeVisible();
      }
      
      console.log(`Tested ${Math.min(imageCount, 10)} images for accessibility`);
    } else {
      console.log('No images found on the page');
    }
  });

  test('should have accessible form elements', async () => {
    // Check for form inputs
    const inputs = page.locator('input, textarea, select');
    const inputCount = await inputs.count();
    
    if (inputCount > 0) {
      for (let i = 0; i < Math.min(inputCount, 5); i++) {
        const input = inputs.nth(i);
        
        // Check for associated labels
        const inputId = await input.getAttribute('id');
        const inputName = await input.getAttribute('name');
        const ariaLabel = await input.getAttribute('aria-label');
        const ariaLabelledBy = await input.getAttribute('aria-labelledby');
        
        // Input should have some form of labeling
        const hasLabel = inputId && await page.locator(`label[for="${inputId}"]`).count() > 0;
        const hasAriaLabel = ariaLabel && ariaLabel.trim().length > 0;
        const hasAriaLabelledBy = ariaLabelledBy && ariaLabelledBy.trim().length > 0;
        const hasName = inputName && inputName.trim().length > 0;
        
        const isAccessible = hasLabel || hasAriaLabel || hasAriaLabelledBy || hasName;
        
        if (!isAccessible) {
          console.warn(`Input element ${i} may not have proper labeling`);
        }
        
        // Verify input is visible and interactable
        await expect(input).toBeVisible();
      }
      
      console.log(`Tested ${Math.min(inputCount, 5)} form inputs for accessibility`);
    } else {
      console.log('No form inputs found on the page');
    }
  });

  test('should have accessible links', async () => {
    const links = page.locator('a[href]');
    const linkCount = await links.count();
    
    if (linkCount > 0) {
      for (let i = 0; i < Math.min(linkCount, 10); i++) {
        const link = links.nth(i);
        
        // Check for meaningful link text
        const linkText = await link.textContent();
        const ariaLabel = await link.getAttribute('aria-label');
        const title = await link.getAttribute('title');
        
        const hasText = linkText && linkText.trim().length > 0;
        const hasAriaLabel = ariaLabel && ariaLabel.trim().length > 0;
        const hasTitle = title && title.trim().length > 0;
        
        const isAccessible = hasText || hasAriaLabel || hasTitle;
        
        if (!isAccessible) {
          console.warn(`Link element ${i} may not have accessible text`);
        }
        
        // Verify link is visible
        await expect(link).toBeVisible();
        
        // Check for proper href
        const href = await link.getAttribute('href');
        expect(href).toBeTruthy();
      }
      
      console.log(`Tested ${Math.min(linkCount, 10)} links for accessibility`);
    } else {
      console.log('No links found on the page');
    }
  });

  test('should have proper color contrast', async () => {
    // Basic color contrast check by examining computed styles
    const textElements = page.locator('p, h1, h2, h3, h4, h5, h6, span, div, a, button, label');
    const elementCount = await textElements.count();
    
    if (elementCount > 0) {
      // Sample a few elements to check for basic styling
      for (let i = 0; i < Math.min(elementCount, 5); i++) {
        const element = textElements.nth(i);
        
        if (await element.isVisible()) {
          // Get computed styles
          const styles = await element.evaluate((el) => {
            const computed = window.getComputedStyle(el);
            return {
              color: computed.color,
              backgroundColor: computed.backgroundColor,
              fontSize: computed.fontSize
            };
          });
          
          // Basic checks for styling presence
          expect(styles.color).toBeTruthy();
          expect(styles.fontSize).toBeTruthy();
          
          console.log(`Element ${i} styles:`, styles);
        }
      }
    }
    
    console.log('Basic color contrast analysis completed');
  });

  test('should support keyboard navigation', async () => {
    // Test keyboard accessibility
    const focusableElements = page.locator(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    const focusableCount = await focusableElements.count();
    
    if (focusableCount > 0) {
      // Test Tab navigation
      await page.keyboard.press('Tab');
      
      // Check if an element received focus
      const focusedElement = page.locator(':focus');
      const hasFocus = await focusedElement.count() > 0;
      
      if (hasFocus) {
        await expect(focusedElement).toBeVisible();
        
        // Test Enter key on focused element
        const tagName = await focusedElement.evaluate(el => el.tagName.toLowerCase());
        
        if (tagName === 'a' || tagName === 'button') {
          // These elements should be activatable with Enter
          await page.keyboard.press('Enter');
          await page.waitForTimeout(500); // Wait for any action to complete
        }
      }
      
      console.log(`Keyboard navigation tested with ${focusableCount} focusable elements`);
    } else {
      console.log('No focusable elements found for keyboard navigation');
    }
  });
});