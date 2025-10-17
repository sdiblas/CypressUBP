# Cypress Automation Framework

Éste proyecto contiene automatizaciones de prueba para un proyecto de cursado.

## 💻 Pre-requisitos

1. Instalar Visual Studio
2. Instalar Node JS

## 💻 Extensiones

1. Cucumber https://marketplace.visualstudio.com/items?itemName=alexkrechik.cucumberautocomplete

# 🧪 Proyecto de Automatización QA con Cypress y Cucumber

Este proyecto implementa pruebas automatizadas **end-to-end (E2E)** y de **UI** utilizando **Cypress** y el **preprocesador Cucumber**, aplicando el patrón **Page Object Model (POM)** para mantener un código limpio, reutilizable y escalable.  
Además, incluye generación de reportes en HTML mediante `cucumber-html-reporter`.

## 🧰 Requisitos Previos

Asegurarse de tener instaladas las siguientes herramientas en el entorno local:

- **Node.js** v18 o superior  
- **npm** (incluido con Node.js)  
- **Git** (para clonar y versionar el repositorio)  
- **Google Chrome** o navegador compatible

---

## ⚙️ Instalación

1. Clonar este repositorio:
  git clone https://github.com/sdiblas/CypressUBP.git
Acceder al directorio del proyecto:

cd CypressUBP
Instalar las dependencias necesarias:

npm install

Ejecución de Pruebas:
Abrir Cypress en modo interactivo
Permite ejecutar los tests visualmente en el navegador.
npm run cypress:open:dev:chrome


Ejecutar pruebas E2E en modo headless
Ejecuta las pruebas sin abrir el navegador .

npm run cypress:runner:e2e:dev:chrome


Generar Reporte en HTML
Este proyecto utiliza cucumber-html-reporter para generar reportes visuales.
Asegurate de tener ejecutadas las pruebas antes de generar el reporte.

Ejecutar el siguiente comando:

node generate-report.js
Se generará el archivo:
cypress/reports/cucumber-html-report.html

El reporte se abrirá automáticamente en tu navegador con los resultados de las pruebas.

Tecnologías Utilizadas
Cypress — Framework principal de automatización

@badeball/cypress-cucumber-preprocessor — Integración con Gherkin/Cucumber

@faker-js/faker — Generación de datos aleatorios

cucumber-html-reporter — Generación de reportes en HTML

Esbuild — Preprocesador rápido de archivos

Autor:
Sergio Di Blasio
Proyecto académico de QA Automation — Universidad Blas Pascal
Desarrollado en Windows 10
Navegador principal: Chrome
Cypress v14.2.1
