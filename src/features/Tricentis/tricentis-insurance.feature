Feature: Tricentis Vehicle Insurance Send Quote

  @smoke @tricentis
  Scenario: Complete Vehicle Insurance Quote - Car
    Given I am on the Tricentis Vehicle Insurance homepage
    When I wait for the Tricentis page to load
    And I fill vehicle data for "moped" type
    And I click next button
    And I fill insurant data for "valid" type
    And I click next button to product data
    And I fill product data for "standard" type
    And I click next button to price option
    And I select "Gold" price option
    And I click next button to send quote
    And I fill quote data for "valid" type
    And I click send email button
    Then I should see success message

  @regression @tricentis
  Scenario: Complete Vehicle Insurance Quote - Motorcycle with Validation
    Given I am on the Tricentis Vehicle Insurance homepage
    When I wait for the Tricentis page to load
    And I fill vehicle data for "motorcycle" type
    And I click next button
    And I fill insurant data for "valid" type
    And I click next button to product data
    And I fill product data for "basic" type
    And I click next button to price option
    And I select "Silver" price option
    And I click next button to send quote
    And I fill quote data for "valid" type
    And I click send email button
    Then I should see success message
    And I should see the final quote