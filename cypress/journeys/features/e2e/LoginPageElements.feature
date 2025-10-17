Feature: Frontend - Elements
  
  Scenario: Verifica elementos visibles en página de logueo
    Given el usuario abre la web de Practicas de Login
    And el campo Username está visible
    And el campo Password está visible
    And el botón de login está visible
    When el botón para ingresar está habilitado
    Then el botón para loguearse tiene el texto Submit

  Scenario: Verificar cantidad de elementos en el menú principal
    Given el usuario abre la web de Practicas de Login
    When el menú principal está visible
    And el usuario observa los ítems del menú principal
    Then el menú principal debe contener exactamente 5 elementos
    And cada elemento debe estar correctamente etiquetado

  Scenario: Verificar que los enlaces del menú redirigen correctamente
    Given el usuario abre la web de Practicas de Login
    When el menú principal está visible
    And el usuario hace clic en cada ítem del menú
    Then cada ítem del menú debe redirigir a la URL esperada

