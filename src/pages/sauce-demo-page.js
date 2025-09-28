const { BasePage } = require('./base-page');

class SauceDemoPage extends BasePage {
  constructor(page) {
    super(page);

    // Login Page Locators
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');

    // Products Page Locators
    this.productsTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.addToCartButtons = page.locator('button[id*="add-to-cart"]');
    this.removeFromCartButtons = page.locator('button[id*="remove"]');

    // Cart Page Locators
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.cartItemQuantities = page.locator('.cart_quantity');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');

    // Navigation Locators
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppLink = page.locator('#reset_sidebar_link');

    // Filter Locators
    this.productSortDropdown = page.locator('.product_sort_container');
  }

  // Login Methods
  async login(username, password) {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async isLoginPageVisible() {
    return await this.isElementVisible(this.usernameInput);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  // Product Methods
  async getProductCount() {
    const count = await this.productItems.count();
    return count;
  }

  async getProductName(index) {
    const productName = this.productNames.nth(index);
    return await this.getText(productName);
  }

  async getProductPrice(index) {
    const productPrice = this.productPrices.nth(index);
    return await this.getText(productPrice);
  }

  async addProductToCart(index) {
    const addButton = this.addToCartButtons.nth(index);
    await this.clickElement(addButton);
  }

  async addProductToCartByName(productName) {
    const productIndex = await this.getProductIndexByName(productName);
    if (productIndex !== -1) {
      await this.addProductToCart(productIndex);
      return true;
    }
    return false;
  }

  async getProductIndexByName(productName) {
    const count = await this.getProductCount();
    for (let i = 0; i < count; i++) {
      const name = await this.getProductName(i);
      if (name === productName) {
        return i;
      }
    }
    return -1;
  }

  async removeProductFromCart(index) {
    const removeButton = this.removeFromCartButtons.nth(index);
    await this.clickElement(removeButton);
  }

  async isProductInCart(productName) {
    const cartItemCount = await this.cartItems.count();
    console.log(`Checking ${cartItemCount} items in cart for: "${productName}"`);

    for (let i = 0; i < cartItemCount; i++) {
      const itemName = await this.getText(this.cartItemNames.nth(i));
      console.log(`Cart item ${i}: "${itemName}"`);
      if (itemName === productName) {
        console.log(`Found match: "${itemName}"`);
        return true;
      }
    }
    console.log(`Product "${productName}" not found in cart`);
    return false;
  }

  // Cart Methods
  async clickCartIcon() {
    await this.clickElement(this.cartIcon);
  }

  async getCartItemCount() {
    const badgeText = await this.getText(this.cartBadge);
    return badgeText ? parseInt(badgeText) : 0;
  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async getCartItemName(index) {
    return await this.getText(this.cartItemNames.nth(index));
  }

  async getCartItemPrice(index) {
    return await this.getText(this.cartItemPrices.nth(index));
  }

  async getCartItemQuantity(index) {
    return await this.getText(this.cartItemQuantities.nth(index));
  }

  async isCartEmpty() {
    const count = await this.getCartItemCount();
    return count === 0;
  }

  async proceedToCheckout() {
    await this.clickElement(this.checkoutButton);
  }

  async continueShopping() {
    await this.clickElement(this.continueShoppingButton);
  }

  // Navigation Methods
  async openMenu() {
    await this.clickElement(this.menuButton);
  }

  async logout() {
    await this.openMenu();
    await this.sleep(1000); // Wait for menu to open
    await this.clickElement(this.logoutLink);
  }

  async resetApp() {
    await this.openMenu();
    await this.sleep(1000); // Wait for menu to open
    await this.clickElement(this.resetAppLink);
  }

  // Filter Methods
  async sortProducts(sortOption) {
    await this.productSortDropdown.selectOption(sortOption);
  }

  async getSortOptions() {
    const options = await this.productSortDropdown.locator('option').allTextContents();
    return options;
  }

  // Validation Methods
  async isProductsPageVisible() {
    return await this.isElementVisible(this.productsTitle);
  }

  async isCartPageVisible() {
    return await this.isElementVisible(this.checkoutButton);
  }

  async getPageTitle() {
    return await this.getText(this.productsTitle);
  }

  // Combined Methods
  async addMultipleProductsToCart(productNames) {
    const results = [];
    for (const productName of productNames) {
      const added = await this.addProductToCartByName(productName);
      results.push({ productName, added });
    }
    return results;
  }

  async verifyCartContents(expectedProducts) {
    const cartItemCount = await this.getCartItemsCount();
    const results = [];

    for (let i = 0; i < cartItemCount; i++) {
      const itemName = await this.getCartItemName(i);
      const itemPrice = await this.getCartItemPrice(i);
      const itemQuantity = await this.getCartItemQuantity(i);

      results.push({
        name: itemName,
        price: itemPrice,
        quantity: itemQuantity
      });
    }

    return {
      actualCount: cartItemCount,
      expectedCount: expectedProducts.length,
      items: results,
      matches: cartItemCount === expectedProducts.length
    };
  }
}

module.exports = { SauceDemoPage };
