# Importación de calificaciones

## Interfaz y endpoint

El frontend ofrece el formulario `CargaMasivaCalificaciones`. La API recibe el archivo en `POST /api/calificaciones/carga-masiva/`, como multipart/form-data en el campo `file`.

Se aceptan extensiones `.xlsx` y `.xls`. El libro debe incluir una hoja llamada `R-FINAL` con estas 16 columnas, en este orden:

| Columna | Campo |
| --- | --- |
| A | N |
| B | ID_STD |
| C | APELLIDOS Y NOMBRES |
| D | SUBNIVEL |
| E | CURSO |
| F | PARALELO |
| G | ASIGNATURA |
| H | DOCENTE |
| I | PERIODO LECTIVO |
| J | TRIM-1 |
| K | TRIM-2 |
| L | TRIM-3 |
| M | PROM |
| N | SUPL |
| O | PROMEDIO |
| P | ESTADO |

## Comportamiento implementado

- Comprueba la hoja `R-FINAL` y que haya al menos 16 columnas.
- Usa la configuración institucional para asignar el período lectivo actual.
- Busca estudiantes por cédula; si no encuentra uno, informa el error y no lo crea.
- Crea asignaturas y docentes si no existen.
- Crea o actualiza la calificación asociada al estudiante, asignatura, docente y período.
- Devuelve cantidades procesadas, insertadas, actualizadas y errores por fila.

No se deben subir ni versionar archivos con información real de estudiantes. Para pruebas locales, utiliza únicamente datos ficticios.
