const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { testDataLoader } = require('../utils/test-data-loader');
const { TricentisInsurancePage } = require('../pages/tricentis-insurance-page');

// Set default timeout to 60 seconds
setDefaultTimeout(60 * 1000);

// Global page object instance
let tricentisPage;

Given('I am on the Tricentis Vehicle Insurance homepage', async function () {
  try {
    await this.page.goto('https://sampleapp.tricentis.com/101/app.php', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
    await this.page.waitForLoadState('domcontentloaded');

    // Initialize the page object once
    tricentisPage = new TricentisInsurancePage(this.page);
  } catch (error) {
    console.log('Retrying page navigation...');
    await this.page.goto('https://sampleapp.tricentis.com/101/app.php', {
      waitUntil: 'load',
      timeout: 60000
    });

    // Initialize the page object after retry
    tricentisPage = new TricentisInsurancePage(this.page);
  }
});

When('I wait for the Tricentis page to load', async function () {
  await this.page.waitForLoadState('domcontentloaded');
});

// Vehicle Data Steps
When('I fill vehicle data for {string} type', async function (vehicleType) {
  const vehicleData = testDataLoader.getVehicleData(vehicleType);

  console.log(`Filling vehicle data for ${vehicleType}:`, vehicleData);

  try {
    await tricentisPage.fillVehicleData(vehicleData);
    console.log('Vehicle data filled successfully');
  } catch (error) {
    console.error('Error filling vehicle data:', error);
    throw error;
  }
});

When('I click next button', async function () {
  await tricentisPage.clickNextToInsurantData();
});

// Insurant Data Steps
When('I fill insurant data for {string} type', async function (insurantType) {
  const insurantData = testDataLoader.getInsurantData(insurantType);

  console.log(`Filling insurant data for ${insurantType}:`, insurantData);

  try {
    await tricentisPage.fillInsurantData(insurantData);
    console.log('Insurant data filled successfully');
  } catch (error) {
    console.error('Error filling insurant data:', error);
    throw error;
  }
});

When('I click next button to product data', async function () {
  await tricentisPage.clickNextToProductData();
});

// Product Data Steps
When('I fill product data for {string} type', async function (productType) {
  const productData = testDataLoader.getProductData(productType);

  console.log(`Filling product data for ${productType}:`, productData);

  try {
    await tricentisPage.fillProductData(productData);
    console.log('Product data filled successfully');
  } catch (error) {
    console.error('Error filling product data:', error);
    throw error;
  }
});

When('I click next button to price option', async function () {
  await tricentisPage.clickNextToPriceOption();
});

// Price Option Steps
When('I select {string} price option', async function (priceOption) {
  await tricentisPage.selectPriceOption(priceOption);
});

When('I click next button to send quote', async function () {
  await tricentisPage.clickNextToSendQuote();
});

// Quote Data Steps
When('I fill quote data for {string} type', async function (quoteType) {
  const quoteData = testDataLoader.getQuoteData(quoteType);

  console.log(`Filling quote data for ${quoteType}:`, quoteData);

  try {
    await tricentisPage.fillQuoteData(quoteData);
    console.log('Quote data filled successfully');
  } catch (error) {
    console.error('Error filling quote data:', error);
    throw error;
  }
});

When('I click send email button', async function () {
  await tricentisPage.clickSendEmail();
});

// Validation Steps
Then('I should see success message', async function () {
  // Wait for success message or confirmation
  await this.page.waitForTimeout(2000); // Give time for processing
  const successIndicators = [
    'text=Success',
    'text=Quote sent',
    'text=Email sent',
    'text=Thank you',
    '.success',
    '.alert-success'
  ];

  let found = false;
  for (const selector of successIndicators) {
    try {
      const element = this.page.locator(selector);
      if (await element.isVisible({ timeout: 5000 })) {
        found = true;
        break;
      }
    } catch (e) {
      // Continue to next selector
    }
  }

  if (!found) {
    // If no success message found, check if we're on a different page
    const currentUrl = this.page.url();
    console.log('Current URL:', currentUrl);
    // Consider it successful if we're not on the same page
    expect(currentUrl).not.toContain('app.php');
  }
});

Then('I should see the final quote', async function () {
  // Look for quote-related elements
  const quoteIndicators = [
    'text=Quote',
    'text=Premium',
    'text=Price',
    '.quote',
    '.premium',
    '.price'
  ];

  let found = false;
  for (const selector of quoteIndicators) {
    try {
      const element = this.page.locator(selector);
      if (await element.isVisible({ timeout: 5000 })) {
        found = true;
        break;
      }
    } catch (e) {
      // Continue to next selector
    }
  }

  // If no specific quote element found, just verify we're on a different page
  if (!found) {
    const currentUrl = this.page.url();
    console.log('Current URL for quote verification:', currentUrl);
    expect(currentUrl).not.toContain('app.php');
  }
});
