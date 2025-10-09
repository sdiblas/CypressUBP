class LoginPageElements {
    elements = {
      usernameInput: () => cy.get("#username"),
      passwordInput: () => cy.get("#password"),
      loginBtn: () => cy.get('#submit'),
    };
  
    usernameFieldVisible(){
      return this.elements.usernameInput().should('be.visible');
    }

    passwordFieldVisible(){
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
      return this.elements.loginBtn().should('contain.text', 'Submit');
    }

    txtCopyright(){
      return this.elements.copyrightText();
    }
}
  
export default LoginPageElements;