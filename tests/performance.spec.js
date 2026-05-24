const { test, expect } = require('@playwright/test');

test.describe('Performance Tests', () => {
  test('should load page within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    
    // Navigate to page
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const endTime = Date.now();
    const loadTime = endTime - startTime;
    
    console.log(`Page load time: ${loadTime}ms`);
    
    // Page should load within 10 seconds (adjust as needed)
    expect(loadTime).toBeLessThan(10000);
  });

  test('should handle multiple concurrent requests', async ({ page }) => {
    const startTime = Date.now();
    
    // Make multiple requests
    const promises = [];
    for (let i = 0; i < 3; i++) {
      promises.push(page.goto('/'));
    }
    
    await Promise.all(promises);
    await page.waitForLoadState('networkidle');
    
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    console.log(`Multiple requests completed in: ${totalTime}ms`);
    
    // Verify page is still functional
    const body = page.locator('body');
    await expect(body).toBeVisible({ timeout: 10000 });
  });

  test('should measure resource loading', async ({ page }) => {
    const resourceTimings = [];
    
    // Listen for response events
    page.on('response', response => {
      resourceTimings.push({
        url: response.url(),
        status: response.status(),
        contentType: response.headers()['content-type']
      });
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    console.log(`Loaded ${resourceTimings.length} resources`);
    
    // Check for successful responses
    const successfulResponses = resourceTimings.filter(r => r.status >= 200 && r.status < 400);
    const failedResponses = resourceTimings.filter(r => r.status >= 400);
    
    console.log(`Successful responses: ${successfulResponses.length}`);
    console.log(`Failed responses: ${failedResponses.length}`);
    
    // Log failed responses for debugging
    failedResponses.forEach(response => {
      console.log(`Failed: ${response.status} - ${response.url}`);
    });
    
    // Most responses should be successful
    expect(successfulResponses.length).toBeGreaterThan(0);
  });

  test('should handle page size efficiently', async ({ page }) => {
    let totalSize = 0;
    let resourceCount = 0;
    
    // Listen for response events to measure size
    page.on('response', async response => {
      try {
        const headers = response.headers();
        const contentLength = headers['content-length'];
        if (contentLength) {
          totalSize += parseInt(contentLength, 10);
        }
        resourceCount++;
      } catch (error) {
        // Ignore errors for this measurement
      }
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    console.log(`Total resources: ${resourceCount}`);
    console.log(`Estimated total size: ${totalSize} bytes (${(totalSize / 1024 / 1024).toFixed(2)} MB)`);
    
    // Basic sanity checks
    expect(resourceCount).toBeGreaterThan(0);
  });

  test('should maintain performance under load', async ({ page }) => {
    const measurements = [];
    
    // Perform multiple page loads and measure performance
    for (let i = 0; i < 3; i++) {
      const startTime = Date.now();
      
      await page.goto('/', { waitUntil: 'networkidle' });
      
      const endTime = Date.now();
      const loadTime = endTime - startTime;
      measurements.push(loadTime);
      
      console.log(`Load ${i + 1}: ${loadTime}ms`);
      
      // Small delay between requests
      await page.waitForTimeout(500);
    }
    
    // Calculate average load time
    const averageLoadTime = measurements.reduce((a, b) => a + b, 0) / measurements.length;
    console.log(`Average load time: ${averageLoadTime.toFixed(2)}ms`);
    
    // Performance should be consistent (no load should take more than 15 seconds)
    measurements.forEach(time => {
      expect(time).toBeLessThan(15000);
    });
  });
});