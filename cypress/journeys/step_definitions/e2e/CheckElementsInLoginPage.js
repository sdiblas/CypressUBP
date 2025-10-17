import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import LoginPageElements  from '../../../pages/LoginPageElements';
const loginPageElements = new LoginPageElements();

// Obtenemos el entorno actual de Cypress
// Esto nos permite usar diferentes configuraciones según el entorno (TST, STG, etc.)
const envi = Cypress.env('ENV');
// Obtenemos la URL base de la aplicación según el entorno
const url = Cypress.env(`${envi}`).url;


Given("el usuario abre la web de Practicas de Login", function () {
    // Visitamos la URL de la aplicación
    cy.visit(`${url}`)
});

When("el campo Username está visible", function () {
    loginPageElements.usernameFieldVisible();
});

When("el campo Password está visible", function () {
    loginPageElements.passwordFieldVisible();
});

When("el botón de login está visible", function () {
    loginPageElements.btnLoginVisible();
});

When("el botón para ingresar está habilitado", function () {
    loginPageElements.btnLoginAvailable();
});

Then("el botón para loguearse tiene el texto Submit", function () {
    loginPageElements.btnLoginText();
});

When("el menú principal está visible", () => {
  cy.get('#menu-primary-items').should('be.visible');
});

When("el usuario observa los ítems del menú principal", () => {
  cy.get('#menu-primary-items li').should('exist');
});

Then("el menú principal debe contener exactamente 5 elementos", () => {
  cy.get('#menu-primary-items li').should('have.length', 5);
});

Then("cada elemento debe estar correctamente etiquetado", () => {
  cy.get('#menu-primary-items li a').each(($el) => {
    cy.wrap($el).invoke('text').should('not.be.empty');
  });
});

When("el usuario hace clic en cada ítem del menú", () => {
  cy.get('#menu-primary-items li a').should('have.length.at.least', 1);
});

Then("cada ítem del menú debe redirigir a la URL esperada", () => {
  const urls = [
    'https://practicetestautomation.com/',
    'https://practicetestautomation.com/practice/',
    'https://practicetestautomation.com/courses/',
    'https://practicetestautomation.com/blog/',
    'https://practicetestautomation.com/contact/'
  ];

  cy.get('#menu-primary-items li a').each(($el, index) => {
    cy.wrap($el).should('have.attr', 'href', urls[index]);
  });
});
