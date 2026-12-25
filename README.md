# Sistema de consulta de notas

Aplicación web para administrar información académica y consultar calificaciones. El repositorio contiene una API Django REST Framework y una interfaz React/Vite.

## Funcionalidad actual

- Modelos para estudiantes, cursos, asignaturas, docentes, períodos lectivos y calificaciones.
- Endpoints de listado y creación para los recursos académicos.
- Actualización de la configuración institucional.
- Carga de un archivo Excel con hoja `R-FINAL` para crear o actualizar calificaciones. El estudiante debe existir previamente.
- Interfaz React con páginas para los módulos, un dashboard y formularios de carga masiva.

La API expone actualmente:

| Ruta | Métodos | Propósito |
| --- | --- | --- |
| `/api/estudiantes/` | GET, POST | Listar y crear estudiantes |
| `/api/cursos/` | GET, POST | Listar y crear cursos |
| `/api/asignaturas/` | GET, POST | Listar y crear asignaturas |
| `/api/docentes/` | GET, POST | Listar y crear docentes |
| `/api/calificaciones/` | GET, POST | Listar y crear calificaciones |
| `/api/calificaciones/carga-masiva/` | POST | Importar calificaciones desde Excel |
| `/api/configuracion/` | GET, PUT | Consultar y actualizar la configuración |

Los formularios del frontend incluyen operaciones de edición/eliminación que todavía no están respaldadas por rutas equivalentes en la API.

## Tecnologías

- Backend: Python, Django, Django REST Framework, PostgreSQL, pandas y openpyxl.
- Frontend: React, Vite, React Router, Axios y Bootstrap.
- Pruebas: Django TestCase, Vitest y Cypress (ver [TESTING.md](TESTING.md) para el estado actual).

## Desarrollo local con Docker

Requisitos: Docker Compose.

```bash
cp .env.example .env
# Edita .env y sustituye todos los valores de ejemplo.
docker compose up --build
docker compose exec web python manage.py migrate
```

La API queda disponible en <http://localhost:8000/api/>. Para ejecutar el frontend:

```bash
cd frontend
npm install
npm run dev
```

Vite inicia normalmente en <http://localhost:5173/>. El cliente API del frontend apunta a `http://localhost:8000/api`.

## Importación Excel

La ruta `/api/calificaciones/carga-masiva/` recibe el archivo en el campo `file`. Acepta `.xlsx` o `.xls` con una hoja llamada `R-FINAL` y espera las columnas descritas en [DOCUMENTACION_IMPORTACION.md](DOCUMENTACION_IMPORTACION.md). La importación busca al estudiante por cédula; no lo crea si no existe.

## Pruebas y limitaciones conocidas

```bash
python manage.py test
cd frontend
npm run test:run
npm run lint
npm run build
```

La documentación de pruebas anterior no correspondía a los archivos existentes. El workflow de CI ejecuta una comprobación de configuración Django, los tests unitarios de Vitest y la compilación frontend; no ejecuta la suite backend completa ni Cypress.

## Seguridad

Este código está orientado al desarrollo local. La API no configura autenticación ni permisos por recurso y actualmente permite operaciones anónimas según los valores predeterminados de DRF. No expongas una instancia con datos reales a Internet sin implementar autenticación, autorización, configuración de producción y controles de privacidad.

Los archivos `.env` y hojas de cálculo están excluidos de Git. No añadas datos reales de estudiantes, calificaciones ni credenciales al repositorio.

## Licencia

El repositorio no incluye actualmente un archivo `LICENSE`; no se debe asumir que el código se ofrece bajo MIT ni otra licencia.
