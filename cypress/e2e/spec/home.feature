Feature: Basic navigation
  As a user
  I want to open the application
  So that I can verify the page is reachable

  Scenario: Open the home page
    Given I open the application
    Then I should be on the frontend url
