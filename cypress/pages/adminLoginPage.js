import { LoginElement } from "./element";

export class AdminLoginPage {
  static elements = LoginElement;

  static open() {
    cy.visit(Cypress.env("backendUrl"));
  }

  static typeUsername(username) {
    cy.get(this.elements.username).first().clear().type(username);
  }

  static typePassword(password) {
    cy.get(this.elements.password).first().clear().type(password, {
      log: false,
    });
  }

  static submit() {
    cy.get(this.elements.submitButton).first().click();
  }

  static login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.submit();
  }

  static getUrl() {
    return cy.url();
  }

  static assertAuthenticated() {
    cy.url().should((url) => {
      expect(url).to.match(/\/Clinic\/admin/i);
      expect(url.toLowerCase()).not.to.include("login");
    });
  }
}

