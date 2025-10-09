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
