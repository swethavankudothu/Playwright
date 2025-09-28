const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('@playwright/test');

class CustomWorldImpl extends World {
  constructor(options) {
    super(options);
    this.browser = null;
    this.context = null;
    this.page = null;
    this.config = {
      headless: process.env.HEADLESS === 'true' || false,
      slowMo: parseInt(process.env.SLOW_MO) || 0,
      mobile: false,
      viewport: { width: 1920, height: 1080 },
      timeout: 60000, // 60 seconds
      browser: 'chromium'
    };
    this.testData = {
      user: {
        username: 'testuser',
        password: 'testpass123',
        email: 'test@example.com'
      },
      product: {
        name: 'Test Product',
        price: '$99.99',
        description: 'This is a test product'
      }
    };
    this.testData = options.parameters || this.testData;
  }

  async init() {
    const browserType = this.getBrowserType();
    this.browser = await browserType.launch({
      headless: this.config.headless,
      slowMo: this.config.slowMo
    });

    this.context = await this.browser.newContext({
      viewport: this.config.mobile
        ? { width: 375, height: 667 }
        : { width: this.config.viewport.width, height: this.config.viewport.height },
      userAgent: this.config.mobile
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15'
        : undefined
    });

    this.page = await this.context.newPage();

    // Set default timeout
    this.page.setDefaultTimeout(this.config.timeout);
  }

  getBrowserType() {
    switch (this.config.browser.toLowerCase()) {
      case 'firefox':
        return firefox;
      case 'webkit':
      case 'safari':
        return webkit;
      case 'chromium':
      case 'chrome':
      default:
        return chromium;
    }
  }

  async destroy() {
    if (this.page) {
      await this.page.close();
    }
    if (this.context) {
      await this.context.close();
    }
    if (this.browser) {
      await this.browser.close();
    }
  }

  log(message) {
    console.log(`[${new Date().toISOString()}] ${message}`);
  }
}

setWorldConstructor(CustomWorldImpl);

module.exports = { CustomWorldImpl };
