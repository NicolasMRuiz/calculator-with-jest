# Calculator Module

Proyecto Node.js con un modulo de calculadora simple y una suite completa de pruebas unitarias usando Jest.

## Caracteristicas

- Operaciones soportadas: suma, resta, multiplicacion y division
- Validacion estricta de inputs
- Soporte para numeros enteros, negativos y decimales
- Manejo controlado de errores personalizados
- Cobertura de codigo alta con umbrales minimos configurados
- Linting con ESLint

## Estructura

```text
calculator/
  |- src/
  |  |- calculator.js
  |  |- errors.js
  |  `- validator.js
  |- tests/
  |  `- calculator.test.js
  |- eslint.config.js
  |- jest.config.js
  |- package.json
  `- README.md
```

## Instalacion

```bash
npm install
```

## Ejecutar tests

```bash
npm test
```

## Ver coverage

```bash
npm run coverage
```

El reporte se muestra en consola y tambien se genera en `coverage/index.html`.

## Ejecutar lint

```bash
npm run lint
```

## Decisiones tecnicas

- Se eligio **Jest** porque ofrece runner, assertions, spies y coverage integrados sin configuracion extra, lo que simplifica el setup y mejora la mantenibilidad.
- La validacion se separo de la logica matematica para mantener responsabilidad unica y facilitar pruebas y evolucion.
- Se implementaron errores custom para distinguir fallos de validacion de errores aritmeticos.
- La calculadora expone funciones puras y predecibles, evitando `NaN`, `undefined` y resultados silenciosamente incorrectos.

## Enfoque TDD

Se siguio un enfoque cercano a TDD: primero se definieron los escenarios y criterios esperados, y luego se implemento la logica para satisfacer esos tests de forma incremental. En una dinamica real de equipo, el siguiente paso natural seria iterar primero con tests rojos y luego con implementacion minima.

## Sobre mocks

El dominio es deliberadamente simple y puro, por lo que no requiere mocks extensivos. Aun asi, la suite incluye un `spy` puntual para demostrar criterio sobre colaboracion entre modulos sin caer en sobreacoplamiento de tests.
