# Frontend React/Vite

Esta interfaz corresponde al módulo web del Sistema de consulta y gestión académica.

Incluye las pantallas de dashboard, estudiantes, cursos, asignaturas, docentes, calificaciones, configuración e importación masiva desde Excel.

## Ejecución

```bash
npm install
npm run dev
```

La aplicación espera que la API Django REST Framework esté disponible en `http://localhost:8000/api`.

## Estado de las funciones

- Las consultas y listados están implementados.
- Los formularios de creación se encuentran disponibles en la interfaz y usan las rutas `POST` existentes.
- Las pantallas de edición están enrutadas, pero el backend todavía no expone endpoints `GET` por detalle ni `PUT/PATCH/DELETE` por recurso.
- La carga masiva conecta con `/api/calificaciones/carga-masiva/`.

Consulta el [README principal](../README.md) y el [plan de desarrollo](../ROADMAP.md) para el estado completo del proyecto.
