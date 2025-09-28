# Playwright + JavaScript + Cucumber Test Automation Framework

A comprehensive test automation framework for web applications using Playwright, JavaScript, and Cucumber with Page Object Model design pattern.

## 🚀 Framework Features

- **Playwright**: Cross-browser automation (Chrome, Firefox, Safari)
- **JavaScript**: Modern ES6+ with async/await support
- **Cucumber**: Behavior-Driven Development (BDD) with Gherkin syntax
- **Page Object Model**: Maintainable and reusable test code structure
- **Parallel Execution**: Run tests concurrently for faster execution
- **Data-Driven Testing**: External JSON test data files
- **Comprehensive Reporting**: HTML and JSON reports with screenshots
- **VS Code Debugging**: Step-by-step debugging support
- **Multiple Applications**: Tricentis Vehicle Insurance & Sauce Demo E-commerce

## 📁 Project Structure

```
Playwright/
├── src/
│   ├── features/                    # Cucumber feature files
│   │   ├── tricentis-insurance.feature
│   │   └── sauce-demo.feature
│   ├── step-definitions/           # Step definition files
│   │   ├── tricentis-insurance.steps.js
│   │   └── sauce-demo.steps.js
│   ├── pages/                      # Page Object Model classes
│   │   ├── base-page.js
│   │   ├── tricentis-insurance-page.js
│   │   └── sauce-demo-page.js
│   ├── support/                    # Cucumber support files
│   │   ├── world.js
│   │   └── hooks.js
│   ├── utils/                      # Utility classes
│   │   └── test-data-loader.js
│   └── data/                       # Test data files
│       └── tricentis-test-data.json
├── reports/                        # Test reports and screenshots
├── .vscode/                        # VS Code configuration
│   ├── launch.json
│   └── settings.json
├── cucumber.config.js              # Cucumber configuration
├── package.json                    # Project dependencies and scripts
└── README.md
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Playwright
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install:browsers
   ```

## 🎯 Test Applications

### 1. Tricentis Vehicle Insurance Application
- **URL**: https://sampleapp.tricentis.com/101/app.php
- **Features**: Complete insurance quote process
- **Test Coverage**: Vehicle data, insurant data, product data, price options, quote submission

### 2. Sauce Demo E-commerce Application
- **URL**: https://www.saucedemo.com/
- **Features**: Login, product browsing, cart management
- **Test Coverage**: Authentication, product selection, cart operations

## 🚀 Running Tests

### Basic Commands

```bash
# Run all tests
npm test
npm run run

# Run with reports
npm run test:report
```

### Application-Specific Tests

```bash
# Tricentis Insurance tests
npm run test:tricentis
npm run test:tricentis:parallel
npm run test:tricentis:report

# Sauce Demo tests
npm run test:saucedemo
npm run test:saucedemo:parallel
npm run test:saucedemo:report
```

### Tag-Based Execution

```bash
# Smoke tests
npm run test:smoke
npm run test:smoke:parallel

# Regression tests
npm run test:regression
npm run test:regression:parallel

# Combined tags
npm run test:smoke-and-tricentis
npm run test:regression-and-tricentis
```

### Parallel Execution

```bash
# Run 2 tests in parallel
npm run test:parallel

# Run 4 tests in parallel
npm run test:parallel4

# Parallel with reports
npm run test:report:parallel
```

## 📊 Complete Script Reference

| Command | Description | Parallel |
|---------|-------------|----------|
| `npm test` | Run all tests sequentially | ❌ |
| `npm run run` | Alias for npm test | ❌ |
| `npm run test:parallel` | Run tests with 2 workers | ✅ |
| `npm run test:parallel4` | Run tests with 4 workers | ✅ |
| `npm run test:smoke` | Run smoke tests only | ❌ |
| `npm run test:smoke:parallel` | Run smoke tests in parallel | ✅ |
| `npm run test:regression` | Run regression tests only | ❌ |
| `npm run test:regression:parallel` | Run regression tests in parallel | ✅ |
| `npm run test:tricentis` | Run Tricentis tests only | ❌ |
| `npm run test:tricentis:parallel` | Run Tricentis tests in parallel | ✅ |
| `npm run test:saucedemo` | Run Sauce Demo tests only | ❌ |
| `npm run test:saucedemo:parallel` | Run Sauce Demo tests in parallel | ✅ |
| `npm run test:report` | Run tests with HTML/JSON reports | ❌ |
| `npm run test:report:parallel` | Run tests with reports in parallel | ✅ |
| `npm run test:smoke-and-tricentis` | Run smoke AND Tricentis tests | ❌ |
| `npm run test:regression-and-tricentis` | Run regression AND Tricentis tests | ❌ |
| `npm run test:smoke-or-regression` | Run smoke OR regression tests | ❌ |
| `npm run test:not-skip` | Run all tests except @skip | ❌ |
| `npm run test:not-skip:parallel` | Run all tests except @skip in parallel | ✅ |

## 🔧 Configuration

### Cucumber Configuration (`cucumber.config.js`)

```javascript
module.exports = {
  default: {
    timeout: 60000,        // 60 seconds timeout
    parallel: 1,           // Sequential execution
    format: ['progress-bar']
  },
  parallel: {
    timeout: 60000,        // 60 seconds timeout
    parallel: 2,           // 2 parallel workers
    format: ['progress-bar']
  },
  parallel4: {
    timeout: 60000,        // 60 seconds timeout
    parallel: 4,           // 4 parallel workers
    format: ['progress-bar']
  }
};
```

### Environment Variables

```bash
# Run tests in headless mode
HEADLESS=true npm test

# Run tests with slow motion (1000ms delay)
SLOW_MO=1000 npm test

# Run tests in headless mode with slow motion
HEADLESS=true SLOW_MO=1000 npm test
```

## 🐛 Debugging

### VS Code Debugging

1. **Open VS Code** in the project directory
2. **Go to Run and Debug** (Ctrl+Shift+D)
3. **Select debug configuration**:
   - `Debug Cucumber Tests` - Debug all tests
   - `Debug Single Scenario - Car` - Debug specific Tricentis scenario
   - `Debug Single Scenario - Motorcycle` - Debug specific Tricentis scenario
   - `Debug Smoke Tests` - Debug smoke tests only
   - `Debug Regression Tests` - Debug regression tests only
   - `Debug Tricentis Tests` - Debug Tricentis tests only
   - `Debug with Reports` - Debug with report generation
   - `Debug with Headless Browser` - Debug without visible browser
   - `Debug with Slow Motion` - Debug with 1-second delays

4. **Set breakpoints** in step definitions or page objects
5. **Press F5** to start debugging

### Debug Commands

```bash
# Debug specific scenario
npx cucumber-js --name "Complete Vehicle Insurance Quote - Car"

# Debug with specific tags
npx cucumber-js --tags "@smoke"

# Debug specific feature file
npx cucumber-js src/features/sauce-demo.feature
```

## 📈 Reports

### Report Locations

- **HTML Report**: `reports/cucumber-report.html`
- **JSON Report**: `reports/cucumber-report.json`
- **Screenshots**: `reports/screenshots/` (on test failures)

### Viewing Reports

1. **Open HTML Report**: Navigate to `reports/cucumber-report.html` in your browser
2. **JSON Report**: Use for CI/CD integration or custom reporting tools
3. **Screenshots**: Automatically captured on test failures for debugging

## 🏗️ Page Object Model

### BasePage Class

```javascript
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) { /* ... */ }
  async waitForElement(locator, timeout) { /* ... */ }
  async clickElement(locator) { /* ... */ }
  async fillInput(locator, text) { /* ... */ }
  async sleep(milliseconds) { /* ... */ }
  // ... more common methods
}
```

### Application-Specific Page Classes

- **TricentisInsurancePage**: Extends BasePage with Tricentis-specific methods
- **SauceDemoPage**: Extends BasePage with Sauce Demo-specific methods

## 📝 Test Data Management

### Test Data Structure

```json
{
  "vehicleTypes": {
    "car": { "make": "BMW", "model": "Car", ... },
    "motorcycle": { "make": "BMW", "model": "Motorcycle", ... }
  },
  "insurantData": {
    "valid": { "firstName": "SA", "lastName": "Swetha", ... }
  },
  "sauceDemo": {
    "credentials": {
      "valid": { "username": "standard_user", "password": "secret_sauce" }
    },
    "products": {
      "backpack": { "name": "Sauce Labs Backpack", "price": "$29.99" }
    }
  }
}
```

### Using Test Data

```javascript
// In step definitions
const vehicleData = testDataLoader.getVehicleData('car');
const credentials = testDataLoader.getSauceDemoCredentials('valid');
```

## 🏷️ Tags

### Available Tags

- `@smoke` - Quick smoke tests
- `@regression` - Comprehensive regression tests
- `@tricentis` - Tricentis application tests
- `@saucedemo` - Sauce Demo application tests
- `@skip` - Skip these tests

### Tag Combinations

```bash
# Run tests with multiple tags
npm run test:smoke-and-tricentis
npm run test:regression-and-tricentis
npm run test:smoke-or-regression
```

## ⚡ Performance

### Execution Times

- **Sequential**: ~3-4 minutes for all tests
- **Parallel (2 workers)**: ~2-3 minutes for all tests
- **Parallel (4 workers)**: ~1-2 minutes for all tests

### Performance Comparison

```bash
# Compare sequential vs parallel execution
npm run test:compare
npm run test:compare:smoke
npm run test:compare:regression
```

## 🧹 Maintenance

### Cleanup Commands

```bash
# Clean reports and test results
npm run clean

# Reinstall browsers
npm run install:browsers
```

### Code Quality

- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **TypeScript**: Type safety (if using TypeScript version)

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Add tests for new functionality**
5. **Run the test suite**
6. **Submit a pull request**

## 📄 License

This project is licensed under the MIT License.

## 👩‍💻 Author

**Swetha** - Test Automation Engineer

---

## 🆘 Troubleshooting

### Common Issues

1. **Browser not found**: Run `npm run install:browsers`
2. **Tests timing out**: Increase timeout in `cucumber.config.js`
3. **Element not found**: Check locators and add explicit waits
4. **Reports not generated**: Ensure `reports/` directory exists

### Getting Help

- Check the [demo.md](demo.md) file for detailed explanations
- Review test logs and screenshots in `reports/screenshots/`
- Use VS Code debugging for step-by-step analysis
- Check browser console for JavaScript errors

---

**Happy Testing! 🎉**
