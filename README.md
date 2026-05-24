# Playwright Automation Project

This project contains automated tests for the application running at `http://localhost:3000` using Playwright.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- The target application running on `http://localhost:3000`

## Installation

1. Clone this repository or create a new directory for the project
2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npm run install:browsers
```

## Project Structure

```
├── package.json                 # Project dependencies and scripts
├── playwright.config.js         # Playwright configuration
├── tests/                       # Test files directory
│   ├── homepage.spec.js         # Homepage functionality tests
│   ├── navigation.spec.js       # Navigation and menu tests
│   ├── forms.spec.js           # Form interactions and input tests
│   ├── accessibility.spec.js   # Accessibility compliance tests
│   └── performance.spec.js     # Performance and load time tests
└── README.md                   # This file
```

## Test Suites

### Homepage Tests (`homepage.spec.js`)
- Basic page loading and structure verification
- Page reload handling
- Responsive design testing
- URL validation

### Navigation Tests (`navigation.spec.js`)
- Navigation element detection and interaction
- Link functionality testing
- Menu interactions (hamburger menus, dropdowns)
- Browser navigation (back/forward)

### Forms Tests (`forms.spec.js`)
- Form element detection and validation
- Input field interactions (text, email, password)
- Button click handling
- Select dropdown interactions
- Form submission testing

### Accessibility Tests (`accessibility.spec.js`)
- Document structure validation
- Heading hierarchy checking
- Image alt text verification
- Link accessibility testing
- Form label associations
- Keyboard navigation support

### Performance Tests (`performance.spec.js`)
- Page load time measurement
- Resource loading analysis
- Concurrent request handling
- Performance consistency testing
- Page size optimization checks

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

### Run tests with debug mode:
```bash
npm run test:debug
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Run specific test file:
```bash
npx playwright test tests/homepage.spec.js
```

### Run tests on specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Reports

After running tests, you can view the HTML report:

```bash
npm run test:report
```

Reports are generated in multiple formats:
- HTML report (interactive)
- JSON report (`test-results.json`)
- JUnit XML report (`test-results.xml`)

## Configuration

### Timeouts
- Test timeout: 60 seconds
- Expect timeout: 10 seconds
- Action timeout: 15 seconds
- Navigation timeout: 30 seconds

### Browsers
Tests run on multiple browsers by default:
- Desktop Chrome
- Desktop Firefox
- Desktop Safari
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

### Screenshots and Videos
- Screenshots: Taken on test failure
- Videos: Recorded on test failure
- Traces: Captured on first retry

## Best Practices Implemented

### Selectors
- Use semantic selectors when possible
- Prefer `data-testid` attributes for test-specific selectors
- Avoid brittle CSS selectors
- Use role-based selectors for accessibility

### Waits
- Explicit waits with `waitForLoadState`
- Element visibility checks with `toBeVisible`
- Network idle waits for dynamic content
- Timeout configurations for different scenarios

### Assertions
- Comprehensive visibility checks
- Timeout specifications for assertions
- Multiple assertion types (text, attributes, states)
- Error handling and meaningful error messages

### Element Interactions
- Hover before click for better reliability
- Input clearing before filling
- Proper handling of disabled elements
- Form submission prevention in tests

## Troubleshooting

### Common Issues

1. **Application not running**: Ensure your application is running on `http://localhost:3000`
2. **Browser installation**: Run `npm run install:browsers` if browsers are missing
3. **Port conflicts**: Update the `baseURL` in `playwright.config.js` if using a different port
4. **Timeout errors**: Increase timeout values in configuration for slower environments

### Debug Mode

For debugging failed tests:
```bash
npm run test:debug
```

This opens Playwright Inspector where you can:
- Step through tests
- Inspect elements
- View console logs
- Analyze network requests

## Extending Tests

### Adding New Test Files
1. Create new `.spec.js` files in the `tests/` directory
2. Follow the existing naming convention
3. Import required Playwright functions
4. Use `test.describe` for test grouping
5. Include proper setup in `test.beforeEach`

### Adding Custom Selectors
```javascript
// Add to playwright.config.js
use: {
  // ... other options
  testIdAttribute: 'data-testid'
}
```

### Environment Variables
Create a `.env` file for environment-specific configurations:
```
BASE_URL=http://localhost:3000
TEST_TIMEOUT=60000
```

## Contributing

1. Follow the existing code structure and naming conventions
2. Add appropriate assertions and waits
3. Include error handling for edge cases
4. Update this README when adding new features
5. Ensure tests are independent and can run in any order

## License

MIT License - feel free to use this project as a template for your own Playwright automation suites.