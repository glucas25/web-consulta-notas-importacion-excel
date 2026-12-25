# Estado de las pruebas

Este archivo describe las pruebas que existen en el repositorio, no una garantía de que estén pasando.

## Frontend

- Vitest está configurado en `frontend/vite.config.js`.
- El test unitario ejecutable (`frontend/src/components/__tests__/simple.test.js`) solo comprueba operaciones básicas.
- Comandos: `cd frontend && npm run test:run`, `npm run lint` y `npm run build`.
- En la validación de esta actualización, Vitest pasó (3 tests) y la compilación pasó. ESLint todavía falla por errores existentes en componentes.

## Backend

`gestion/test_models_simplified.py` contiene pruebas para el esquema actual. `gestion/test_models.py` y `gestion/test_views.py` contienen código antiguo con saltos de línea escapados y no son módulos Python válidos.

`python manage.py check` pasó. La ejecución de `python manage.py test` no pudo completarse en este entorno porque no había un servidor PostgreSQL disponible; por tanto, la suite backend no está verificada.

## End-to-end y CI

El workflow de GitHub Actions ejecuta `python manage.py check`, las pruebas unitarias de Vitest y la compilación del frontend. No ejecuta la suite completa del backend, ESLint ni Cypress.

Los archivos Cypress existentes contienen saltos de línea escapados en vez de saltos reales y no son ejecutables tal como están. No hay ejecuciones recientes visibles ni cobertura verificada.

La compilación del frontend mostró una advertencia por el tamaño de un bundle.
