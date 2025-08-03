# 📁 Documentación del Sistema de Importación

## 📋 Resumen

El sistema de importación ha sido simplificado para enfocarse únicamente en la importación de calificaciones desde hojas Excel R-FINAL. Este documento describe el nuevo proceso automatizado que detecta y procesa archivos de notas sin requerir datos personales adicionales.

## 🎯 Características Principales

### ✅ **Ventajas del Nuevo Sistema**
- **🔍 Detección Automática**: Escanea archivos .xlsx en busca de hojas "R-FINAL"
- **📊 Importación Completa**: Carga estudiantes, cursos, asignaturas, docentes y calificaciones
- **🚀 Proceso Simplificado**: Sin necesidad de archivo de datos personales
- **⚡ Rendimiento Optimizado**: Procesamiento más rápido y eficiente
- **🔧 Mantenimiento Fácil**: Estructura de datos minimalista

### ❌ **Datos Eliminados**
- Información personal de estudiantes (fecha nacimiento, dirección, teléfono)
- Datos de representantes
- Información médica o social

## 📊 Formato de Archivo Requerido

### 📁 **Tipo de Archivo**
- **Extensión**: `.xlsx` (Excel)
- **Hoja Requerida**: `R-FINAL`
- **Codificación**: UTF-8 recomendada

### 📋 **Columnas Obligatorias**

| Columna | Descripción | Tipo | Ejemplo |
|---------|-------------|------|---------|
| `ID_STD` | Cédula del estudiante | String | "1234567890" |
| `APELLIDOS Y NOMBRES` | Nombre completo | String | "PÉREZ LÓPEZ JUAN CARLOS" |
| `SUBNIVEL` | Subnivel educativo | String | "1 BGU" |
| `CURSO` | Nombre del curso | String | "PRIMERO DE BACHILLERATO GENERAL UNIFICADO" |
| `PARALELO` | Paralelo del curso | String | "A" |
| `PERIODO LECTIVO` | Período académico | String | "2024-2025" |
| `ASIGNATURA` | Nombre de la asignatura | String | "MATEMÁTICA" |
| `DOCENTE` | Nombre del docente | String | "GARCÍA MARÍA ELENA" |
| `TRIM-1` | Calificación trimestre 1 | Decimal | 8.50 |
| `TRIM-2` | Calificación trimestre 2 | Decimal | 9.00 |
| `TRIM-3` | Calificación trimestre 3 | Decimal | 8.75 |
| `PROM` | Promedio | Decimal | 8.75 |
| `SUPL` | Nota supletoria | Decimal | 7.00 |
| `PROMEDIO` | Promedio final | Decimal | 8.75 |
| `ESTADO` | Estado final | String | "APROBADO" |

### 📝 **Ejemplo de Estructura**

```
| ID_STD     | APELLIDOS Y NOMBRES    | SUBNIVEL | CURSO                              | PARALELO | ASIGNATURA | TRIM-1 | TRIM-2 | TRIM-3 | PROM | ESTADO   |
|------------|------------------------|----------|------------------------------------|----------|------------|--------|--------|--------|------|----------|
| 1234567890 | PÉREZ LÓPEZ JUAN CARLOS| 1 BGU    | PRIMERO DE BACHILLERATO GENERAL    | A        | MATEMÁTICA | 8.50   | 9.00   | 8.75   | 8.75 | APROBADO |
| 0987654321 | GÓMEZ MARÍA FERNANDA   | 1 BGU    | PRIMERO DE BACHILLERATO GENERAL    | A        | MATEMÁTICA | 7.25   | 8.00   | 7.50   | 7.58 | APROBADO |
```

## 🔧 Configuración del Sistema

### 📥 **Ubicación de Archivos**

```python
# Estructura recomendada
consulta-notas/
├── archivos_importacion/
│   ├── MATEMATICA-1BGU-A.xlsx
│   ├── LENGUA-2BGU-B.xlsx
│   └── CIENCIAS-3BGU-C.xlsx
└── manage.py
```

### ⚙️ **Configuración en Django**

```python
# settings.py
IMPORT_FILES_PATH = os.path.join(BASE_DIR, 'archivos_importacion')

# Configuración de importación
IMPORT_CONFIG = {
    'SHEET_NAME': 'R-FINAL',
    'BATCH_SIZE': 1000,
    'VALIDATE_CEDULA': True,
    'CREATE_MISSING_RECORDS': True
}
```

## 🚀 Proceso de Importación

### 1. **Detección Automática**

```python
def import_data(files):
    """
    Importa calificaciones desde archivos Excel con hojas R-FINAL
    """
    for filename, file_content in files.items():
        if filename.endswith('.xlsx'):
            try:
                excel_file = pd.ExcelFile(file_content)
                if 'R-FINAL' in excel_file.sheet_names:
                    df_calificaciones = pd.read_excel(file_content, sheet_name='R-FINAL')
                    process_grades_data(df_calificaciones, filename)
                else:
                    print(f"Archivo {filename} no contiene hoja R-FINAL")
                    continue
            except Exception as e:
                print(f"Error procesando archivo {filename}: {e}")
                continue
```

### 2. **Procesamiento de Datos**

```python
def process_grades_data(df, filename):
    """
    Procesa datos de calificaciones y crea registros
    """
    for index, row in df.iterrows():
        # 1. Crear o obtener período lectivo
        periodo_lectivo, _ = PeriodoLectivo.objects.get_or_create(
            nombre=row['PERIODO LECTIVO']
        )
        
        # 2. Crear o obtener asignatura
        asignatura, _ = Asignatura.objects.get_or_create(
            nombre=row['ASIGNATURA']
        )
        
        # 3. Crear o obtener docente
        docente, _ = Docente.objects.get_or_create(
            nombre=row['DOCENTE']
        )
        
        # 4. Crear o obtener curso
        curso, _ = Curso.objects.get_or_create(
            subnivel=row['SUBNIVEL'],
            nombre=row['CURSO'],
            paralelo=row['PARALELO']
        )
        
        # 5. Crear o obtener estudiante
        full_name = row['APELLIDOS Y NOMBRES'].split()
        apellidos = " ".join(full_name[:2])
        nombres = " ".join(full_name[2:])
        
        estudiante, created = Estudiante.objects.get_or_create(
            cedula=str(row['ID_STD']),
            defaults={
                'apellidos': apellidos,
                'nombres': nombres,
                'curso': curso,
            }
        )
        
        if created:
            print(f"Estudiante '{row['APELLIDOS Y NOMBRES']}' creado desde {filename}")
        
        # 6. Crear calificación
        Calificacion.objects.create(
            estudiante=estudiante,
            asignatura=asignatura,
            docente=docente,
            periodo_lectivo=periodo_lectivo,
            trimestre1=row['TRIM-1'] if not pd.isna(row['TRIM-1']) else None,
            trimestre2=row['TRIM-2'] if not pd.isna(row['TRIM-2']) else None,
            trimestre3=row['TRIM-3'] if not pd.isna(row['TRIM-3']) else None,
            promedio=row['PROM'] if not pd.isna(row['PROM']) else None,
            supletorio=row['SUPL'] if not pd.isna(row['SUPL']) else None,
            promedio_final=row['PROMEDIO'] if not pd.isna(row['PROMEDIO']) else None,
            estado=row['ESTADO']
        )
```

### 3. **Validaciones Aplicadas**

```python
# Validación de cédula ecuatoriana
def validate_cedula(cedula):
    if not cedula or len(cedula) != 10:
        return False
    
    digits = [int(d) for d in cedula]
    coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2]
    
    sum_total = 0
    for i in range(9):
        result = digits[i] * coefficients[i]
        if result > 9:
            result -= 9
        sum_total += result
    
    verifier = (10 - (sum_total % 10)) % 10
    return verifier == digits[9]

# Validación de calificaciones
def validate_grade(grade):
    if pd.isna(grade):
        return True  # Permitir valores nulos
    return 0 <= float(grade) <= 10

# Validación de datos requeridos
def validate_required_fields(row):
    required_fields = ['ID_STD', 'APELLIDOS Y NOMBRES', 'ASIGNATURA', 'DOCENTE']
    for field in required_fields:
        if pd.isna(row[field]) or str(row[field]).strip() == '':
            return False, f"Campo requerido vacío: {field}"
    return True, "OK"
```

## 📋 Comandos de Importación

### 🔧 **Comando de Django**

```bash
# Crear comando personalizado
# management/commands/importar_notas.py

from django.core.management.base import BaseCommand
from gestion.import_data import import_data
import os

class Command(BaseCommand):
    help = 'Importa calificaciones desde archivos Excel'
    
    def add_arguments(self, parser):
        parser.add_argument(
            '--directorio',
            type=str,
            default='archivos_importacion',
            help='Directorio con archivos Excel'
        )
    
    def handle(self, *args, **options):
        directorio = options['directorio']
        files = {}
        
        for filename in os.listdir(directorio):
            if filename.endswith('.xlsx'):
                filepath = os.path.join(directorio, filename)
                files[filename] = filepath
        
        if files:
            import_data(files)
            self.stdout.write(
                self.style.SUCCESS(f'Importación completada. {len(files)} archivos procesados.')
            )
        else:
            self.stdout.write(
                self.style.WARNING('No se encontraron archivos Excel en el directorio.')
            )
```

### 🚀 **Ejecución**

```bash
# Importar desde directorio por defecto
python manage.py importar_notas

# Importar desde directorio específico
python manage.py importar_notas --directorio /ruta/completa/archivos

# Importar archivo individual (Django shell)
python manage.py shell
>>> from gestion.import_data import import_data
>>> import_data({'archivo.xlsx': '/ruta/completa/archivo.xlsx'})
```

## 📊 Monitoreo y Logs

### 📝 **Sistema de Logging**

```python
import logging

logger = logging.getLogger(__name__)

def import_data_with_logging(files):
    """
    Importación con logging detallado
    """
    logger.info(f"Iniciando importación de {len(files)} archivos")
    
    stats = {
        'archivos_procesados': 0,
        'estudiantes_creados': 0,
        'calificaciones_importadas': 0,
        'errores': []
    }
    
    for filename, file_content in files.items():
        try:
            logger.info(f"Procesando archivo: {filename}")
            # ... proceso de importación ...
            stats['archivos_procesados'] += 1
            
        except Exception as e:
            error_msg = f"Error en {filename}: {str(e)}"
            logger.error(error_msg)
            stats['errores'].append(error_msg)
    
    logger.info(f"Importación completada: {stats}")
    return stats
```

### 📈 **Métricas de Importación**

```python
class ImportMetrics:
    def __init__(self):
        self.reset()
    
    def reset(self):
        self.files_processed = 0
        self.students_created = 0
        self.students_updated = 0
        self.grades_imported = 0
        self.errors = []
        self.start_time = None
        self.end_time = None
    
    def start_import(self):
        self.start_time = datetime.now()
    
    def finish_import(self):
        self.end_time = datetime.now()
    
    def get_duration(self):
        if self.start_time and self.end_time:
            return self.end_time - self.start_time
        return None
    
    def get_summary(self):
        return {
            'archivos_procesados': self.files_processed,
            'estudiantes_creados': self.students_created,
            'estudiantes_actualizados': self.students_updated,
            'calificaciones_importadas': self.grades_imported,
            'errores': len(self.errors),
            'duracion': str(self.get_duration()),
            'tasa_exito': self.get_success_rate()
        }
    
    def get_success_rate(self):
        total = self.files_processed
        if total == 0:
            return 0
        return ((total - len(self.errors)) / total) * 100
```

## 🔍 Troubleshooting

### ❌ **Errores Comunes**

#### 1. **Archivo sin hoja R-FINAL**
```
Error: Archivo no contiene hoja R-FINAL
Solución: Verificar que el archivo Excel tenga una hoja llamada exactamente "R-FINAL"
```

#### 2. **Columnas faltantes**
```
Error: KeyError: 'ID_STD'
Solución: Verificar que todas las columnas requeridas estén presentes en el archivo
```

#### 3. **Formato de cédula inválido**
```
Error: Cédula inválida: 123456789
Solución: Verificar que las cédulas tengan 10 dígitos y cumplan el algoritmo ecuatoriano
```

#### 4. **Calificaciones fuera de rango**
```
Error: Calificación inválida: 15.0
Solución: Las calificaciones deben estar entre 0 y 10
```

### 🛠️ **Herramientas de Depuración**

```python
# Validador de archivos antes de importar
def validate_excel_file(filepath):
    """
    Valida estructura de archivo Excel antes de importar
    """
    try:
        excel_file = pd.ExcelFile(filepath)
        
        # Verificar hoja R-FINAL
        if 'R-FINAL' not in excel_file.sheet_names:
            return False, "Falta hoja R-FINAL"
        
        # Leer primeras filas
        df = pd.read_excel(filepath, sheet_name='R-FINAL', nrows=5)
        
        # Verificar columnas requeridas
        required_columns = [
            'ID_STD', 'APELLIDOS Y NOMBRES', 'SUBNIVEL', 'CURSO', 
            'PARALELO', 'ASIGNATURA', 'DOCENTE', 'ESTADO'
        ]
        
        missing_columns = [col for col in required_columns if col not in df.columns]
        if missing_columns:
            return False, f"Columnas faltantes: {missing_columns}"
        
        return True, "Archivo válido"
        
    except Exception as e:
        return False, f"Error al leer archivo: {str(e)}"

# Uso
is_valid, message = validate_excel_file('/ruta/archivo.xlsx')
if not is_valid:
    print(f"Archivo inválido: {message}")
```

## 📋 Lista de Verificación

### ✅ **Antes de Importar**
- [ ] Verificar que los archivos sean .xlsx
- [ ] Confirmar que existe la hoja "R-FINAL"
- [ ] Validar que todas las columnas requeridas están presentes
- [ ] Revisar formato de cédulas (10 dígitos)
- [ ] Verificar que las calificaciones estén en rango 0-10
- [ ] Confirmar que los campos requeridos no estén vacíos

### ✅ **Durante la Importación**
- [ ] Monitorear logs en tiempo real
- [ ] Verificar creación de estudiantes nuevos
- [ ] Confirmar que las calificaciones se asocian correctamente
- [ ] Revisar que no hay duplicados inesperados

### ✅ **Después de Importar**
- [ ] Verificar conteo total de registros importados
- [ ] Revisar estadísticas de éxito/error
- [ ] Validar integridad de datos en la base de datos
- [ ] Confirmar que la consulta de notas funciona correctamente

## 📞 Soporte

### 🐛 **Reportar Problemas de Importación**
- **Incluir**: Archivo de ejemplo (sin datos sensibles)
- **Describir**: Mensaje de error exacto
- **Adjuntar**: Logs de la importación
- **Especificar**: Versión del sistema

### 📧 **Contacto**
- **Email**: soporte-importacion@consulta-notas.com
- **Issues**: GitHub Issues con etiqueta "importación"

---

*Última actualización: Enero 2025 - Versión 3.0.0*