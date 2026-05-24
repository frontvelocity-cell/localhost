import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig): Promise<void> {
  console.log('🚀 Starting Playwright Test Suite Setup...');
  
  const { baseURL } = config.projects[0]?.use || {};
  
  if (baseURL) {
    console.log(`🌐 Base URL: ${baseURL}`);
    
    // Optional: Verify that the application is running
    try {
      const browser = await chromium.launch();
      const page = await browser.newPage();
      
      console.log('🔍 Checking if application is accessible...');
      await page.goto(baseURL, { timeout: 30000 });
      
      const title = await page.title();
      console.log(`✅ Application is running. Page title: "${title}"`);
      
      await browser.close();
    } catch (error) {
      console.error('❌ Failed to access application:', error);
      console.log('⚠️  Make sure your application is running on the specified URL');
      // Don't throw error to allow tests to run and provide better error messages
    }
  }
  
  // Setup test results directory
  const fs = require('fs');
  const path = require('path');
  
  const testResultsDir = path.join(process.cwd(), 'test-results');
  if (!fs.existsSync(testResultsDir)) {
    fs.mkdirSync(testResultsDir, { recursive: true });
    console.log('📁 Created test-results directory');
  }
  
  console.log('✅ Global setup completed successfully');
}

export default globalSetup;