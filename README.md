# Playwright TypeScript Automation Project

A comprehensive Playwright automation test suite built with TypeScript, featuring modern testing practices and robust configuration.

## 🚀 Features

- **TypeScript Support**: Full TypeScript implementation with strict typing
- **Multi-Browser Testing**: Chrome, Firefox, Safari, and mobile browsers
- **Accessibility Testing**: Built-in accessibility checks and best practices
- **Responsive Testing**: Mobile and desktop viewport testing
- **Visual Testing**: Screenshot capture and visual regression capabilities
- **Comprehensive Reporting**: HTML, JSON, and JUnit reports
- **CI/CD Ready**: Optimized for continuous integration environments

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A running application on `http://localhost:3000` (or update the baseURL in `playwright.config.ts`)

## 🛠️ Installation

1. **Clone or create the project structure**:
   ```bash
   mkdir playwright-typescript-project
   cd playwright-typescript-project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npm run install:browsers
   ```

## 🏃‍♂️ Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run tests with UI mode (interactive)
npm run test:ui

# Debug tests
npm run test:debug

# Generate code (record interactions)
npm run test:codegen
```

### Advanced Options

```bash
# Run specific test file
npx playwright test tests/homepage.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests with specific tag
npx playwright test --grep="accessibility"

# Run tests in parallel
npx playwright test --workers=4
```

## 📁 Project Structure

```
playwright-typescript-project/
├── tests/
│   ├── homepage.spec.ts          # Homepage functionality tests
│   ├── navigation.spec.ts        # Navigation and routing tests
│   └── accessibility.spec.ts     # Accessibility compliance tests
├── utils/
│   ├── global-setup.ts          # Global test setup configuration
│   └── global-teardown.ts       # Global test cleanup
├── test-results/                # Test artifacts and reports
├── playwright-report/           # HTML test reports
├── playwright.config.ts         # Main Playwright configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Project dependencies and scripts
└── README.md                   # This file
```

## 🧪 Test Suites

### Homepage Tests (`tests/homepage.spec.ts`)
- Page loading verification
- Responsive design testing
- Basic functionality validation
- Error handling checks

### Navigation Tests (`tests/navigation.spec.ts`)
- Menu and navigation functionality
- Internal and external link handling
- Keyboard navigation support
- Navigation state management

### Accessibility Tests (`tests/accessibility.spec.ts`)
- Document structure validation
- Heading hierarchy checks
- Image alt text verification
- Form accessibility compliance
- Keyboard navigation support
- Color contrast analysis

## ⚙️ Configuration

### Browser Configuration

The project is configured to test across multiple browsers and devices:
- Desktop: Chrome, Firefox, Safari, Edge
- Mobile: Chrome Mobile, Safari Mobile

### Timeouts and Retries

- **Action Timeout**: 30 seconds
- **Navigation Timeout**: 30 seconds
- **Test Timeout**: 60 seconds
- **Retries**: 2 on CI, 0 locally

### Reporting

Multiple report formats are generated:
- **HTML Report**: Interactive report with screenshots and traces
- **JSON Report**: Machine-readable results
- **JUnit Report**: CI/CD integration format

## 🔧 Customization

### Updating Base URL

To test a different application, update the `baseURL` in `playwright.config.ts`:

```typescript
use: {
  baseURL: 'https://your-app.com',
  // ... other options
}
```

### Adding New Tests

1. Create a new test file in the `tests/` directory
2. Follow the existing patterns for imports and structure
3. Use descriptive test names and proper assertions

Example test structure:

```typescript
import { test, expect, type Page } from '@playwright/test';

test.describe('Feature Name Tests', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('/');
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('should do something specific', async () => {
    // Test implementation
  });
});
```

## 📊 Reports and Artifacts

After running tests, you can view results:

```bash
# Open HTML report
npm run test:report

# View trace files (for failed tests)
npx playwright show-trace test-results/trace.zip
```

## 🚀 CI/CD Integration

The project is optimized for CI/CD environments:

- Automatic browser installation
- Retry logic for flaky tests
- Multiple report formats
- Screenshot and video capture on failures
- Trace collection for debugging

### GitHub Actions Example

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: 18
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npm test
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

## 🛠️ Troubleshooting

### Common Issues

1. **Application not running**: Ensure your app is running on the configured baseURL
2. **Browser installation**: Run `npm run install:browsers` if browsers are missing
3. **Timeout errors**: Increase timeouts in `playwright.config.ts` if needed
4. **Flaky tests**: Add explicit waits and improve selectors

### Debug Mode

For debugging failing tests:

```bash
# Run in debug mode
npm run test:debug

# Run specific test in debug mode
npx playwright test tests/homepage.spec.ts --debug
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 📄 License

MIT License - feel free to use this project as a starting point for your own automation needs.

---

**Happy Testing! 🎭**