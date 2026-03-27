export class HomePage {
 static open() {
    cy.visit("/");
  }

  static getTitle() {
    return cy.title();
  }

  static getUrl() {
    return cy.url();
  }
}


