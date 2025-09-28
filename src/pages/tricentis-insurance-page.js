const { BasePage } = require('./base-page');

class TricentisInsurancePage extends BasePage {
  constructor(page) {
    super(page);

    // Vehicle Data Locators
    this.makeSelect = page.locator('#make');
    this.modelSelect = page.locator('#model');
    this.cylinderCapacityInput = page.locator('#cylindercapacity');
    this.enginePerformanceInput = page.locator('#engineperformance');
    this.dateOfManufactureInput = page.locator('#dateofmanufacture');
    this.numberOfSeatsSelect = page.locator('#numberofseats');
    this.fuelSelect = page.locator('#fuel');
    this.listPriceInput = page.locator('#listprice');
    this.licensePlateNumberInput = page.locator('#licenseplatenumber');
    this.annualMileageInput = page.locator('#annualmileage');
    this.nextEnterInsurantDataButton = page.locator('#nextenterinsurantdata');

    // Insurant Data Locators
    this.firstNameInput = page.locator('#firstname');
    this.lastNameInput = page.locator('#lastname');
    this.birthDateInput = page.locator('#birthdate');
    this.genderMaleRadio = page.locator('//label[text()="Male"]');
    this.genderFemaleRadio = page.locator('//label[text()="Female"]');
    this.countrySelect = page.locator('#country');
    this.zipCodeInput = page.locator('#zipcode');
    this.occupationSelect = page.locator('#occupation');
    this.nextEnterProductDataButton = page.locator('#nextenterproductdata');

    // Product Data Locators
    this.startDateInput = page.locator('#startdate');
    this.insuranceSumSelect = page.locator('#insurancesum');
    this.meritRatingSelect = page.locator('#meritrating');
    this.damageInsuranceSelect = page.locator('#damageinsurance');
    this.optionalProductsCheckbox = page.locator('#EuroProtection');
    this.courtesyCarSelect = page.locator('#courtesycar');
    this.nextSelectPriceOptionButton = page.locator('#nextselectpriceoption');

    // Price Option Locators
    this.goldOptionRadio = page.locator('#selectGold');
    this.nextSendQuoteButton = page.locator('#nextsendquote');

    // Send Quote Locators
    this.emailInput = page.locator('#email');
    this.phoneInput = page.locator('#phone');
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.confirmPasswordInput = page.locator('#confirmpassword');
    this.commentsTextarea = page.locator('#Comments');
    this.sendEmailButton = page.locator('#sendemail');

    // General Locators
    this.applicationTitle = page.locator('h1, .title, [data-testid="title"]');
    this.navigationMenu = page.locator('nav, .main-navigation, [role="navigation"]');
    this.insuranceForm = page.locator('form, #insurance-form');
    this.quoteSection = page.locator('.quote, #quote-section');
    this.errorMessages = page.locator('.error, .alert-danger, [role="alert"]');
  }

  // Vehicle Data Methods
  async selectMake(make) {
    await this.makeSelect.selectOption(make);
  }

  async selectModel(model) {
    await this.modelSelect.selectOption(model);
  }

  async fillCylinderCapacity(capacity) {
    await this.fillInput(this.cylinderCapacityInput, capacity);
  }

  async fillEnginePerformance(performance) {
    await this.fillInput(this.enginePerformanceInput, performance);
  }

  async fillDateOfManufacture(date) {
    await this.fillInput(this.dateOfManufactureInput, date);
  }

  async selectNumberOfSeats(seats) {
    await this.numberOfSeatsSelect.selectOption(seats);
  }

  async selectFuel(fuel) {
    await this.fuelSelect.selectOption(fuel);
  }

  async fillListPrice(price) {
    await this.fillInput(this.listPriceInput, price);
  }

  async fillLicensePlateNumber(license) {
    await this.fillInput(this.licensePlateNumberInput, license);
  }

  async fillAnnualMileage(mileage) {
    await this.fillInput(this.annualMileageInput, mileage);
  }

  async clickNextToInsurantData() {
    await this.clickElement(this.nextEnterInsurantDataButton);
    await this.sleep(3000);
  }

  // Insurant Data Methods
  async fillFirstName(firstName) {
    await this.fillInput(this.firstNameInput, firstName);
  }

  async fillLastName(lastName) {
    await this.fillInput(this.lastNameInput, lastName);
  }

  async fillBirthDate(birthDate) {
    await this.clickElement(this.birthDateInput);
    await this.fillInput(this.birthDateInput, birthDate);
  }
  async selectCountry(country) {
    await this.countrySelect.selectOption(country);
  }

  async selectGender(gender) {
    if (gender.toLowerCase() === 'male') {
      await this.genderMaleRadio.click();
    } else if (gender.toLowerCase() === 'female') {
      await this.genderFemaleRadio.click();
    } else {
      throw new Error(`Invalid gender: ${gender}. Must be 'male' or 'female'`);
    }
  }

  async selectMaleGender() {
    await this.genderMaleRadio.click();
  }


  async fillZipCode(zipCode) {
    await this.fillInput(this.zipCodeInput, zipCode);
  }

  async selectOccupation(occupation) {
    await this.occupationSelect.selectOption(occupation);
  }

  async clickNextToProductData() {
    await this.clickElement(this.nextEnterProductDataButton);
    await this.sleep(3000);
  }

  // Product Data Methods
  async fillStartDate(startDate) {
    await this.fillInput(this.startDateInput, startDate);
  }

  async selectInsuranceSum(sum) {
    await this.insuranceSumSelect.selectOption(sum);
  }

  async selectMeritRating(rating) {
    // Wait for the dropdown to be ready
    await this.page.waitForSelector('#meritrating', { timeout: 10000 });
    await this.meritRatingSelect.selectOption(rating);
  }

  async selectDamageInsurance(insurance) {
    await this.damageInsuranceSelect.selectOption(insurance);
  }

  async checkOptionalProducts() {
    // Try clicking the checkbox directly first
    try {
      await this.optionalProductsCheckbox.click();
    } catch (error) {
      // If direct click fails, try clicking the label
      const label = this.page.locator('label[for="EuroProtection"]');
      await label.click();
    }
  }

  async selectCourtesyCar(car) {
    await this.courtesyCarSelect.selectOption(car);
  }

  async clickNextToPriceOption() {
    await this.clickElement(this.nextSelectPriceOptionButton);
    await this.sleep(3000);
  }

  // Price Option Methods
  async selectGoldOption() {
    await this.goldOptionRadio.check();
  }

  async clickNextToSendQuote() {
    await this.clickElement(this.nextSendQuoteButton);
    await this.sleep(3000);
  }

  // Send Quote Methods
  async fillEmail(email) {
    await this.fillInput(this.emailInput, email);
  }

  async fillPhone(phone) {
    await this.fillInput(this.phoneInput, phone);
  }

  async fillUsername(username) {
    await this.fillInput(this.usernameInput, username);
  }

  async fillPassword(password) {
    await this.fillInput(this.passwordInput, password);
  }

  async fillConfirmPassword(confirmPassword) {
    await this.fillInput(this.confirmPasswordInput, confirmPassword);
  }

  async fillComments(comments) {
    await this.fillInput(this.commentsTextarea, comments);
  }

  async clickSendEmail() {
    await this.clickElement(this.sendEmailButton);
  }

  // Combined Methods
  async fillVehicleData(vehicleData) {
    await this.selectMake(vehicleData.make);
    await this.selectModel(vehicleData.model);
    await this.fillCylinderCapacity(vehicleData.cylinderCapacity);
    await this.fillEnginePerformance(vehicleData.enginePerformance);
    await this.fillDateOfManufacture(vehicleData.dateOfManufacture);
    await this.selectNumberOfSeats(vehicleData.numberOfSeats);
    await this.selectFuel(vehicleData.fuel);
    await this.fillListPrice(vehicleData.listPrice);
    await this.fillLicensePlateNumber(vehicleData.licensePlateNumber);
    await this.fillAnnualMileage(vehicleData.annualMileage);
  }

  async fillInsurantData(insurantData) {
    await this.fillFirstName(insurantData.firstName);
    await this.fillLastName(insurantData.lastName);
    await this.fillBirthDate(insurantData.birthDate);
    // Select gender if provided, otherwise default to female
    if (insurantData.gender) {
      await this.selectGender(insurantData.gender);
    } else {
      await this.selectGender('female');
    }
    await this.selectCountry(insurantData.country);
    await this.fillZipCode(insurantData.zipCode);
    await this.selectOccupation(insurantData.occupation);
    await this.sleep(3000);
  }

  async fillProductData(productData) {
    await this.fillStartDate(productData.startDate);
    await this.selectInsuranceSum(productData.insuranceSum);
    await this.selectMeritRating(productData.meritRating);
    await this.selectDamageInsurance(productData.damageInsurance);
    if (productData.optionalProducts) {
      await this.checkOptionalProducts();
    }
    await this.selectCourtesyCar(productData.courtesyCar);
    await this.sleep(3000);
  }

  async fillQuoteData(quoteData) {
    await this.fillEmail(quoteData.email);
    await this.fillPhone(quoteData.phone);
    await this.fillUsername(quoteData.username);
    await this.fillPassword(quoteData.password);
    await this.fillConfirmPassword(quoteData.confirmPassword);
    await this.fillComments(quoteData.comments);
  }

  async selectPriceOption(option) {
    const optionLocator = this.page.locator(`#select${option}`);
    await optionLocator.check();
  }

  async navigateToNextStep() {
    const nextButton = this.page.locator('button[id*="next"]');
    await this.clickElement(nextButton);
  }

  // Validation Methods
  async isVehicleFormVisible() {
    return await this.isElementVisible(this.makeSelect);
  }

  async isInsurantFormVisible() {
    return await this.isElementVisible(this.firstNameInput);
  }

  async isProductFormVisible() {
    return await this.isElementVisible(this.startDateInput);
  }

  async isPriceOptionFormVisible() {
    return await this.isElementVisible(this.goldOptionRadio);
  }

  async isQuoteFormVisible() {
    return await this.isElementVisible(this.emailInput);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessages);
  }

  async isSuccessMessageVisible() {
    const successMessage = this.page.locator('text=Success');
    return await this.isElementVisible(successMessage);
  }
}

module.exports = { TricentisInsurancePage };
