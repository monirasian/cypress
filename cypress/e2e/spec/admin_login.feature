Feature: Admin panel login
  As an admin user
  I want to log in to the admin panel
  So that I can access backend functionality

  Scenario: Open admin login page
    Given I open the admin login page
    Then I should be on the backend url

  Scenario: Login with valid credentials
    Given I open the admin login page
    When I login with admin credentials
    Then I should see admin dashboard or authenticated area
