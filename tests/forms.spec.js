const { test, expect } = require('@playwright/test');

test.describe('Forms and Interactions Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should handle form elements', async ({ page }) => {
    // Look for forms on the page
    const forms = page.locator('form');
    const formCount = await forms.count();
    
    if (formCount > 0) {
      for (let i = 0; i < formCount; i++) {
        const form = forms.nth(i);
        await expect(form).toBeVisible({ timeout: 10000 });
        
        // Check for form inputs
        const inputs = form.locator('input, textarea, select');
        const inputCount = await inputs.count();
        
        for (let j = 0; j < inputCount; j++) {
          const input = inputs.nth(j);
          const inputType = await input.getAttribute('type');
          
          if (inputType !== 'hidden' && inputType !== 'submit') {
            await expect(input).toBeVisible({ timeout: 10000 });
          }
        }
      }
    }
  });

  test('should handle input interactions', async ({ page }) => {
    // Find text inputs
    const textInputs = page.locator('input[type="text"], input[type="email"], input[type="password"], textarea');
    const inputCount = await textInputs.count();
    
    if (inputCount > 0) {
      const input = textInputs.first();
      await expect(input).toBeVisible({ timeout: 10000 });
      
      // Test input interaction
      await input.click({ timeout: 5000 });
      await input.fill('Test input');
      await page.waitForTimeout(500);
      
      // Verify input value
      const value = await input.inputValue();
      expect(value).toBe('Test input');
      
      // Clear input
      await input.clear();
      const clearedValue = await input.inputValue();
      expect(clearedValue).toBe('');
    }
  });

  test('should handle button interactions', async ({ page }) => {
    // Find buttons
    const buttons = page.locator('button, input[type="button"], input[type="submit"]');
    const buttonCount = await buttons.count();
    
    if (buttonCount > 0) {
      for (let i = 0; i < Math.min(buttonCount, 3); i++) {
        const button = buttons.nth(i);
        
        if (await button.isVisible()) {
          await expect(button).toBeVisible({ timeout: 10000 });
          
          // Test button hover
          await button.hover({ timeout: 5000 });
          await page.waitForTimeout(500);
          
          // Check if button is enabled before clicking
          const isEnabled = await button.isEnabled();
          if (isEnabled) {
            // Only click if it's not a submit button to avoid form submission
            const buttonType = await button.getAttribute('type');
            if (buttonType !== 'submit') {
              await button.click({ timeout: 5000 });
              await page.waitForTimeout(1000);
            }
          }
        }
      }
    }
  });

  test('should handle select dropdowns', async ({ page }) => {
    const selects = page.locator('select');
    const selectCount = await selects.count();
    
    if (selectCount > 0) {
      const select = selects.first();
      await expect(select).toBeVisible({ timeout: 10000 });
      
      // Get options
      const options = select.locator('option');
      const optionCount = await options.count();
      
      if (optionCount > 1) {
        // Select second option (first is usually default)
        const secondOption = options.nth(1);
        const optionValue = await secondOption.getAttribute('value');
        
        if (optionValue) {
          await select.selectOption(optionValue);
          await page.waitForTimeout(500);
          
          // Verify selection
          const selectedValue = await select.inputValue();
          expect(selectedValue).toBe(optionValue);
        }
      }
    }
  });
});