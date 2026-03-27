import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
import { HomePage } from "../pages/homePage";

Given("I open the application", () => {
  HomePage.open();
});

Then("I should see the page title contains {string}", (expectedText) => {
  HomePage.getTitle().should("include", expectedText);
});

Then("I should be on the frontend url", () => {
  HomePage.getUrl().should("include", "/clinic/");
});
