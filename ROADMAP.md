# Plan de desarrollo

Este documento describe el estado comprobable del proyecto y separa las funciones terminadas de las que quedan por completar.

## Implementado

### Backend

- Modelos para estudiantes, cursos, asignaturas, docentes, períodos lectivos, calificaciones y configuración institucional.
- Listado y creación mediante Django REST Framework para estudiantes, cursos, asignaturas, docentes y calificaciones.
- Consulta y actualización parcial de la configuración institucional.
- Importación masiva de `.xlsx` y `.xls` desde la hoja `R-FINAL`.
- Actualización de calificaciones existentes mediante la combinación de estudiante, asignatura, docente y período lectivo.
- Creación automática de asignaturas y docentes durante la importación.

### Frontend

- Aplicación React/Vite con navegación y páginas por módulo.
- Dashboard y visualización de registros.
- Búsqueda y filtros en estudiantes y calificaciones.
- Consulta de calificaciones por estudiante.
- Formularios de creación en las rutas disponibles.
- Pantalla de carga masiva de calificaciones.
- Pantalla de configuración institucional.

## Implementación parcial

- Los formularios de edición están definidos en el frontend, pero requieren endpoints REST que todavía no existen.
- Las pantallas de eliminación están incompletas o no están respaldadas por el backend.
- El formulario manual de calificaciones necesita alinearse con el modelo real de calificaciones.
- Las pruebas documentadas no cubren todos los flujos implementados.

## Pendiente

### Prioridad alta

1. Crear endpoints `GET`, `PUT/PATCH` y `DELETE` para cada recurso por identificador.
2. Conectar completamente edición y eliminación del frontend con el backend.
3. Validar y corregir el formulario manual de calificaciones.
4. Mantener consistencia entre datos listados, formularios y serializadores.
5. Agregar pruebas automáticas para creación, edición, eliminación e importación.

### Seguridad y operación

1. Implementar autenticación.
2. Implementar autorización y roles.
3. Proteger datos personales y calificaciones.
4. Preparar configuración segura para producción.
5. Definir una política de respaldo y recuperación.

### Funcionalidades futuras

- Reportes académicos y exportación.
- Historial de cambios y auditoría.
- Gestión completa de períodos lectivos.
- Validaciones académicas configurables.
- Mejores mensajes de confirmación y manejo de errores.

## Limitaciones conocidas

- La API no tiene autenticación ni permisos por recurso.
- La carga masiva no crea estudiantes; estos deben registrarse previamente.
- La edición/eliminación de estudiantes, cursos, asignaturas, docentes y calificaciones no está disponible por API.
- El sistema está orientado actualmente a desarrollo local y no debe exponerse públicamente con datos reales sin implementar seguridad.
