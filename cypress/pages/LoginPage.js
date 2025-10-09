class LoginPage {
    elements = {
      usernameInput: () => cy.get("#username"),
      passwordInput: () => cy.get("#password"),
      loginBtn: () => cy.get('#submit'),
      errorText: () => cy.get('#error'),
    };
  
    typeUsername(username) {
      this.elements.usernameInput().type(username);
    }
  
    typePassword(password) {
      this.elements.passwordInput().type(password);
    }
  
    usernameFieldVisible(){
      return this.elements.usernameInput().should('be.visible');
    }

    PasswordFieldVisible(){
      return this.elements.passwordInput().should('be.visible');
    }

    clickLogin() {
      this.elements.loginBtn().click();
    }

    btnLoginVisible(){
      return this.elements.loginBtn().should('be.visible');
    }

    btnLoginAvailable(){
      return this.elements.loginBtn().should('not.be.disabled');
    }

    btnLoginText(){
      return this.elements.loginBtn().should('contain.text', 'SUBMIT');
    }

    txtCopyright(){
      return this.elements.copyrightText();
    }

    getErrorMessage() {
      return this.elements.errorText();
    }
}
  
export default LoginPage;