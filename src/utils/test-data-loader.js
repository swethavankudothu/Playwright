const fs = require('fs');
const path = require('path');

class TestDataLoader {
  constructor() {
    this.testData = null;
  }

  static getInstance() {
    if (!TestDataLoader.instance) {
      TestDataLoader.instance = new TestDataLoader();
    }
    return TestDataLoader.instance;
  }

  loadTestData() {
    if (!this.testData) {
      const dataPath = path.join(process.cwd(), 'src', 'data', 'tricentis-test-data.json');
      const rawData = fs.readFileSync(dataPath, 'utf8');
      this.testData = JSON.parse(rawData);
    }
    return this.testData;
  }

  getVehicleData(vehicleType) {
    const data = this.loadTestData();
    return data.vehicleTypes[vehicleType];
  }

  getInsurantData(insurantType) {
    const data = this.loadTestData();
    return data.insurantData[insurantType];
  }

  getProductData(productType) {
    const data = this.loadTestData();
    return data.productData[productType];
  }

  getQuoteData(quoteType) {
    const data = this.loadTestData();
    return data.quoteData[quoteType];
  }

  getScenarioData(scenarioType) {
    const data = this.loadTestData();
    return data.testScenarios[scenarioType];
  }

  // Sauce Demo methods
  getSauceDemoCredentials(credentialType) {
    const data = this.loadTestData();
    return data.sauceDemo.credentials[credentialType];
  }

  getSauceDemoProduct(productType) {
    const data = this.loadTestData();
    return data.sauceDemo.products[productType];
  }

  getSauceDemoCartData(cartType) {
    const data = this.loadTestData();
    return data.sauceDemo.cart[cartType];
  }

  getAllSauceDemoProducts() {
    const data = this.loadTestData();
    return Object.values(data.sauceDemo.products);
  }
}

const testDataLoader = TestDataLoader.getInstance();

module.exports = { testDataLoader };
