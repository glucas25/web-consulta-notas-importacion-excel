# Sistema de consulta y gestión académica

Aplicación web con API Django REST Framework e interfaz React/Vite para consultar información académica y administrar calificaciones.

> **Estado del proyecto:** el desarrollo está parcialmente implementado. La aplicación permite importar y consultar datos, así como crear algunos registros. No debe considerarse todavía un sistema completo de administración académica porque la edición y eliminación por API no están disponibles.

## Qué permite actualmente

### Desarrollado y disponible

- Visualizar un dashboard con resúmenes de estudiantes, cursos, asignaturas, docentes y calificaciones.
- Buscar y filtrar estudiantes por subnivel, curso, paralelo, nombre o cédula.
- Consultar y buscar calificaciones por estudiante, cédula, asignatura o docente.
- Visualizar las calificaciones asociadas a un estudiante.
- Crear estudiantes, cursos, asignaturas y docentes mediante las rutas de colección de la API.
- Crear calificaciones mediante `POST /api/calificaciones/`.
- Importar calificaciones desde Excel `.xlsx` o `.xls` usando una hoja llamada `R-FINAL`.
- Crear o actualizar registros de calificación durante la importación.
- Crear automáticamente asignaturas y docentes encontrados en el Excel si todavía no existen.
- Consultar y actualizar la configuración institucional y el período lectivo actual.

### Importación de Excel

La ruta `POST /api/calificaciones/carga-masiva/` recibe el archivo en el campo `file`.

- Busca a cada estudiante por cédula; no crea estudiantes nuevos.
- Busca o crea la asignatura y el docente.
- Usa el período lectivo configurado en el sistema.
- Crea una calificación si no existe o actualiza sus datos si ya existe.
- Devuelve cantidades de registros procesados, insertados, actualizados y errores por fila.

Las columnas y el formato esperado están documentados en [DOCUMENTACION_IMPORTACION.md](DOCUMENTACION_IMPORTACION.md).

## Estado real de las operaciones

| Recurso | Listar | Consultar detalle | Crear | Editar | Eliminar |
| --- | --- | --- | --- | --- | --- |
| Estudiantes | Sí | No | Sí | No por API | No por API |
| Cursos | Sí | No | Sí | No por API | No por API |
| Asignaturas | Sí | No | Sí | No por API | No por API |
| Docentes | Sí | No | Sí | No por API | No por API |
| Calificaciones | Sí | No | Sí | No por API | No por API |
| Configuración institucional | Sí | N/A | N/A | Sí | N/A |
| Importación masiva de notas | N/A | N/A | Sí | Sí, al actualizar coincidencias | N/A |

La interfaz contiene pantallas y formularios con rutas de edición y opciones visibles para editar o eliminar, pero esas acciones todavía no cuentan con endpoints REST completos. Por ello, no deben considerarse una función terminada.

## API disponible

| Ruta | Métodos | Propósito |
| --- | --- | --- |
| `/api/estudiantes/` | `GET`, `POST` | Listar o crear estudiantes |
| `/api/cursos/` | `GET`, `POST` | Listar o crear cursos |
| `/api/asignaturas/` | `GET`, `POST` | Listar o crear asignaturas |
| `/api/docentes/` | `GET`, `POST` | Listar o crear docentes |
| `/api/calificaciones/` | `GET`, `POST` | Listar o crear calificaciones |
| `/api/calificaciones/carga-masiva/` | `POST` | Importar o actualizar calificaciones desde Excel |
| `/api/configuracion/` | `GET`, `PUT` | Consultar o actualizar la configuración |

## Pendiente de desarrollo

- Agregar endpoints REST de detalle, actualización y eliminación para estudiantes, cursos, asignaturas, docentes y calificaciones.
- Completar y validar correctamente los formularios manuales de edición y eliminación del frontend.
- Alinear el formulario manual de calificaciones con el modelo real y sus campos trimestrales.
- Incorporar validaciones más completas, reglas académicas y reportes de errores.
- Implementar autenticación, autorización y roles.
- Restringir operaciones según el perfil del usuario.
- Preparar configuración segura para producción, incluyendo variables de entorno y despliegue.
- Agregar pruebas backend integrales y pruebas E2E que cubran los flujos reales.

El plan detallado se encuentra en [ROADMAP.md](ROADMAP.md).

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

Este proyecto se distribuye bajo la licencia MIT. Consulta [LICENSE](LICENSE).
