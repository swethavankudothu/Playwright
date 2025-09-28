Feature: Sauce Demo E-commerce Application
  As a user
  I want to interact with the Sauce Demo application
  So that I can verify e-commerce functionality works correctly

  @smoke @saucedemo
  Scenario: Login and add product to cart
    Given I am on the Sauce Demo login page
    When I login with valid credentials
    Then I should see the products page
    When I add "Sauce Labs Backpack" to cart
    And I click on cart icon
    Then I should see "Sauce Labs Backpack" in cart
    And the cart count should be "1"

  @regression @saucedemo
  Scenario: Add multiple products and verify cart count
    Given I am on the Sauce Demo login page
    When I login with valid credentials
    Then I should see the products page
    When I add "Sauce Labs Backpack" to cart
    And I add "Test.allTheThings() T-Shirt (Red)" to cart
    And I click on cart icon
    Then I should see "Sauce Labs Backpack" in cart
    And I should see "Test.allTheThings() T-Shirt (Red)" in cart
    And the cart count should be "2"

  @saucedemo
  Scenario: Login with invalid credentials
    Given I am on the Sauce Demo login page
    When I login with invalid credentials
    Then I should see an error message

  @saucedemo
  Scenario: Add product and verify product details in cart
    Given I am on the Sauce Demo login page
    When I login with valid credentials
    Then I should see the products page
    When I add "Sauce Labs Backpack" to cart
    And I click on cart icon
    Then I should see "Sauce Labs Backpack" in cart
    And the product price should be "$29.99"
    And the product quantity should be "1"

  @saucedemo
  Scenario: Remove product from cart
    Given I am on the Sauce Demo login page
    When I login with valid credentials
    Then I should see the products page
    When I add "Sauce Labs Backpack" to cart
    And I add "Test.allTheThings() T-Shirt (Red)" to cart
    And I click on cart icon
    Then I should see "2" items in cart
    When I remove "Sauce Labs Backpack" from cart
    Then I should see "1" items in cart
    And I should not see "Sauce Labs Backpack" in cart
    And I should see "Test.allTheThings() T-Shirt (Red)" in cart
