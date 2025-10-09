Feature: Frontend - Elements
  
  Scenario: Verifica elementos visibles en página de logueo
    Given el usuario abre la web de Practicas de Login
    And el campo Username está visible
    And el campo Password está visible
    And el botón de login está visible
    When el botón para ingresar está habilitado
    Then el botón para loguearse tiene el texto Submit