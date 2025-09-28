const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { testDataLoader } = require('../utils/test-data-loader');
const { SauceDemoPage } = require('../pages/sauce-demo-page');

// Set default timeout to 60 seconds
setDefaultTimeout(60 * 1000);

// Global page object instance
let sauceDemoPage;

Given('I am on the Sauce Demo login page', async function () {
  try {
    await this.page.goto('https://www.saucedemo.com/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
    await this.page.waitForLoadState('domcontentloaded');

    // Initialize the page object once
    sauceDemoPage = new SauceDemoPage(this.page);

    // Verify we're on the login page
    const isLoginPage = await sauceDemoPage.isLoginPageVisible();
    expect(isLoginPage).toBe(true);
  } catch (error) {
    console.log('Retrying page navigation...');
    await this.page.goto('https://www.saucedemo.com/', {
      waitUntil: 'load',
      timeout: 60000
    });

    // Initialize the page object after retry
    sauceDemoPage = new SauceDemoPage(this.page);
  }
});

When('I login with valid credentials', async function () {
  const credentials = testDataLoader.getSauceDemoCredentials('valid');

  console.log('Logging in with valid credentials:', credentials.username);

  try {
    await sauceDemoPage.login(credentials.username, credentials.password);
    console.log('Login successful');
  } catch (error) {
    console.error('Error during login:', error);
    throw error;
  }
});

When('I login with invalid credentials', async function () {
  const credentials = testDataLoader.getSauceDemoCredentials('invalid');

  console.log('Logging in with invalid credentials:', credentials.username);

  try {
    await sauceDemoPage.login(credentials.username, credentials.password);
    console.log('Login attempted with invalid credentials');
  } catch (error) {
    console.error('Error during login:', error);
    throw error;
  }
});

Then('I should see the products page', async function () {
  // Wait for products page to load
  await this.page.waitForLoadState('networkidle');

  const isProductsPage = await sauceDemoPage.isProductsPageVisible();
  expect(isProductsPage).toBe(true);

  const pageTitle = await sauceDemoPage.getPageTitle();
  expect(pageTitle).toBe('Products');

  console.log('Successfully navigated to products page');
});

When('I add {string} to cart', async function (productName) {
  console.log(`Adding ${productName} to cart`);

  try {
    const added = await sauceDemoPage.addProductToCartByName(productName);
    expect(added).toBe(true);
    console.log(`${productName} added to cart successfully`);
  } catch (error) {
    console.error(`Error adding ${productName} to cart:`, error);
    throw error;
  }
});

When('I click on cart icon', async function () {
  console.log('Clicking on cart icon');

  try {
    await sauceDemoPage.clickCartIcon();
    await this.page.waitForLoadState('networkidle');
    console.log('Cart page loaded successfully');
  } catch (error) {
    console.error('Error clicking cart icon:', error);
    throw error;
  }
});

Then('I should see {string} in cart', async function (productName) {
  console.log(`Verifying ${productName} is in cart`);

  try {
    const isInCart = await sauceDemoPage.isProductInCart(productName);
    expect(isInCart).toBe(true);
    console.log(`${productName} found in cart`);
  } catch (error) {
    console.error(`Error verifying ${productName} in cart:`, error);
    throw error;
  }
});

Then('I should not see {string} in cart', async function (productName) {
  console.log(`Verifying ${productName} is not in cart`);

  try {
    const isInCart = await sauceDemoPage.isProductInCart(productName);
    expect(isInCart).toBe(false);
    console.log(`${productName} not found in cart`);
  } catch (error) {
    console.error(`Error verifying ${productName} not in cart:`, error);
    throw error;
  }
});

Then('the cart count should be {string}', async function (expectedCount) {
  const expectedCountNum = parseInt(expectedCount);
  console.log(`Verifying cart count is ${expectedCountNum}`);

  try {
    const actualCount = await sauceDemoPage.getCartItemCount();
    expect(actualCount).toBe(expectedCountNum);
    console.log(`Cart count verified: ${actualCount}`);
  } catch (error) {
    console.error('Error verifying cart count:', error);
    throw error;
  }
});

Then('I should see {string} items in cart', async function (expectedCount) {
  const expectedCountNum = parseInt(expectedCount);
  console.log(`Verifying cart has ${expectedCountNum} items`);

  try {
    const actualCount = await sauceDemoPage.getCartItemsCount();
    expect(actualCount).toBe(expectedCountNum);
    console.log(`Cart items count verified: ${actualCount}`);
  } catch (error) {
    console.error('Error verifying cart items count:', error);
    throw error;
  }
});

Then('the product price should be {string}', async function (expectedPrice) {
  console.log(`Verifying product price is ${expectedPrice}`);

  try {
    // Get the first item in cart (assuming we're checking the first item)
    const actualPrice = await sauceDemoPage.getCartItemPrice(0);
    expect(actualPrice).toBe(expectedPrice);
    console.log(`Product price verified: ${actualPrice}`);
  } catch (error) {
    console.error('Error verifying product price:', error);
    throw error;
  }
});

Then('the product quantity should be {string}', async function (expectedQuantity) {
  const expectedQuantityNum = parseInt(expectedQuantity);
  console.log(`Verifying product quantity is ${expectedQuantityNum}`);

  try {
    // Get the first item in cart (assuming we're checking the first item)
    const actualQuantity = await sauceDemoPage.getCartItemQuantity(0);
    const actualQuantityNum = parseInt(actualQuantity);
    expect(actualQuantityNum).toBe(expectedQuantityNum);
    console.log(`Product quantity verified: ${actualQuantityNum}`);
  } catch (error) {
    console.error('Error verifying product quantity:', error);
    throw error;
  }
});

When('I remove {string} from cart', async function (productName) {
  console.log(`Removing ${productName} from cart`);

  try {
    // Find the product index in cart
    const cartItemCount = await sauceDemoPage.getCartItemsCount();
    let productIndex = -1;

    for (let i = 0; i < cartItemCount; i++) {
      const itemName = await sauceDemoPage.getCartItemName(i);
      if (itemName === productName) {
        productIndex = i;
        break;
      }
    }

    if (productIndex !== -1) {
      await sauceDemoPage.removeProductFromCart(productIndex);
      console.log(`${productName} removed from cart successfully`);
    } else {
      throw new Error(`${productName} not found in cart`);
    }
  } catch (error) {
    console.error(`Error removing ${productName} from cart:`, error);
    throw error;
  }
});

Then('I should see an error message', async function () {
  console.log('Verifying error message is displayed');

  try {
    const errorMessage = await sauceDemoPage.getErrorMessage();
    expect(errorMessage).toBeTruthy();
    expect(errorMessage.length).toBeGreaterThan(0);
    console.log(`Error message displayed: ${errorMessage}`);
  } catch (error) {
    console.error('Error verifying error message:', error);
    throw error;
  }
});

// Additional utility steps
When('I wait for {int} seconds', async function (seconds) {
  console.log(`Waiting for ${seconds} seconds`);
  await sauceDemoPage.sleep(seconds * 1000);
});

When('I logout from the application', async function () {
  console.log('Logging out from application');

  try {
    await sauceDemoPage.logout();
    await this.page.waitForLoadState('networkidle');
    console.log('Logout successful');
  } catch (error) {
    console.error('Error during logout:', error);
    throw error;
  }
});

Then('I should be back on the login page', async function () {
  console.log('Verifying we are back on login page');

  try {
    const isLoginPage = await sauceDemoPage.isLoginPageVisible();
    expect(isLoginPage).toBe(true);
    console.log('Successfully returned to login page');
  } catch (error) {
    console.error('Error verifying login page:', error);
    throw error;
  }
});
