# Playwright Project

A Playwright test automation project set up for testing web applications using JavaScript.

## Project Structure

```
AIAgentMCP/
├── tests/
│   └── example.spec.js          # Example test file
├── playwright.config.js         # Playwright configuration
├── package.json                 # Project dependencies
├── .gitignore                   # Git ignore rules
└── README.md                    # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

The project dependencies are already installed. If you need to reinstall, run:

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with UI mode
```bash
npm run test:ui
```

### Run tests in headed mode (browser visible)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

## Configuration

The project is configured in `playwright.config.js` with:
- **Test directory**: `./tests`
- **Browsers**: Chromium, Firefox, WebKit
- **Reporter**: HTML report
- **Base URL**: http://localhost:3000 (modify as needed)

## Writing Tests

Example test structure:

```javascript
const { test, expect } = require('@playwright/test');

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});
```

## Documentation

For more information, visit [Playwright Documentation](https://playwright.dev)
