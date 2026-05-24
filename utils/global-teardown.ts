import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig): Promise<void> {
  console.log('🧹 Starting Playwright Test Suite Teardown...');
  
  // Clean up any global resources if needed
  // For example: close database connections, stop servers, etc.
  
  // Log test run summary
  const fs = require('fs');
  const path = require('path');
  
  try {
    const resultsPath = path.join(process.cwd(), 'test-results', 'results.json');
    
    if (fs.existsSync(resultsPath)) {
      const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
      
      console.log('📊 Test Run Summary:');
      console.log(`   Total Tests: ${results.stats?.total || 'N/A'}`);
      console.log(`   Passed: ${results.stats?.passed || 'N/A'}`);
      console.log(`   Failed: ${results.stats?.failed || 'N/A'}`);
      console.log(`   Skipped: ${results.stats?.skipped || 'N/A'}`);
    }
  } catch (error) {
    console.log('ℹ️  Could not read test results for summary');
  }
  
  console.log('✅ Global teardown completed successfully');
}

export default globalTeardown;