import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { AdminLoginPage } from "../pages/adminLoginPage";
import { LoginData } from "../pages/data";



Given("I open the admin login page", () => {
  AdminLoginPage.open();
});

When("I login with admin credentials", () => {
  if (!LoginData.userName || !LoginData.password) {
    throw new Error(
      "Missing USERNAME/PASSWORD in Cypress env. Set them via cypress.env.json or --env USERNAME=...,PASSWORD=..."
    );
  }

  AdminLoginPage.login(LoginData.userName, LoginData.password);
});

Then("I should be on the backend url", () => {
  AdminLoginPage.getUrl().should("include", "/clinic/admin");
});

Then("I should see admin dashboard or authenticated area", () => {
  AdminLoginPage.assertAuthenticated();
});
