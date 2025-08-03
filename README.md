# 🎓 Sistema de Gestión Académica

<p align="center">
  <img src="https://img.shields.io/badge/Version-4.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/Django-5.0-green.svg" alt="Django">
  <img src="https://img.shields.io/badge/React-19.1-blue.svg" alt="React">
  <img src="https://img.shields.io/badge/PostgreSQL-16-blue.svg" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Bootstrap-5.3-purple.svg" alt="Bootstrap">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License">
</p>

<p align="center">
  <strong>Sistema completo de gestión académica con carga masiva de calificaciones desde Excel y diseño moderno responsive</strong>
</p>

## 📋 Descripción

Sistema integral de gestión académica diseñado para instituciones educativas modernas. Ofrece una solución completa para la administración de estudiantes, cursos, docentes y calificaciones, con **importación masiva desde archivos Excel** y una interfaz moderna y responsive.

## ✨ Características Principales

### 🚀 **Funcionalidades Core Completas**
- **👨‍🎓 Gestión Completa de Estudiantes**: CRUD con filtros avanzados por subnivel, curso y paralelo
- **🏫 Gestión de Cursos**: Administración con conteo automático de estudiantes matriculados
- **📚 Gestión de Asignaturas**: CRUD completo con validaciones
- **👩‍🏫 Gestión de Docentes**: Registro y administración de personal académico
- **📊 Gestión de Calificaciones**: Sistema completo con trimestres, promedios, supletorios y estados
- **📁 Carga Masiva Avanzada**: Importación automática desde hojas Excel R-FINAL con preservación de cédulas

### 🎯 **Sistema de Calificaciones Avanzado**
- **📈 Importación Masiva**: Carga desde archivos Excel con validación de 16 columnas
- **📊 Visualización Completa**: Vista detallada con todos los trimestres y promedios
- **🔍 Filtros Avanzados**: Búsqueda por estudiante, asignatura, docente o estado
- **📱 Diseño Responsive**: Interfaz optimizada para todos los dispositivos
- **⚡ Rendimiento Optimizado**: Carga rápida y navegación fluida

### 🎨 **Interfaz Moderna**
- **🎭 Diseño Material**: Interfaz moderna con Bootstrap 5 y componentes personalizados
- **📱 Responsive Design**: Adaptable a móviles, tablets y desktop
- **🌈 Esquema de Colores**: Diseño profesional con gradientes y sombras
- **⚡ Navegación Fluida**: Transiciones suaves y estados visuales claros
- **🔧 Header Configurable**: Información de institución y período lectivo personalizable

### ⚙️ **Gestión de Configuración**
- **🏛️ Configuración de Institución**: Nombre, período lectivo, dirección y contacto
- **📅 Períodos Lectivos**: Gestión automática de años académicos
- **🔄 Configuración Dinámica**: Cambios reflejados inmediatamente en toda la aplicación

## 🏗️ Arquitectura del Sistema

```
📦 Sistema de Gestión Académica
├── 🔧 Backend (Django REST Framework)
│   ├── 📊 API REST completa con serializers optimizados
│   ├── 🗄️ Base de datos PostgreSQL con migraciones
│   ├── 📁 Sistema de importación masiva desde Excel
│   ├── ⚙️ Gestión de configuración institucional
│   └── 🧪 Suite completa de tests
├── 🎨 Frontend (React + Vite)
│   ├── ⚛️ Componentes React con hooks personalizados
│   ├── 🔍 Sistema de filtros dependientes
│   ├── 📱 Diseño responsive con Bootstrap 5
│   ├── 🎭 Interfaz moderna con animaciones CSS
│   └── 🧠 Context API para estado global
└── 🚀 Deployment
    ├── 🐳 Docker Compose para desarrollo
    └── 📊 Configuración para producción
```

## 🛠️ Stack Tecnológico

### Backend
- **🐍 Python 3.11+**
- **🌐 Django 5.0** - Framework web principal
- **🔌 Django REST Framework** - API REST robusta
- **🗄️ PostgreSQL 16** - Base de datos principal
- **📊 Pandas + OpenPyXL** - Procesamiento de archivos Excel
- **🧪 Django TestCase** - Framework de testing

### Frontend
- **⚛️ React 19.1** - Framework de UI moderno
- **⚡ Vite 7.0** - Build tool y dev server rápido
- **🎨 Bootstrap 5.3** - Framework CSS con componentes
- **🔌 Axios** - Cliente HTTP para API
- **🛣️ React Router DOM 7.0** - Enrutamiento SPA
- **🧪 Vitest + Testing Library** - Testing moderno

### Herramientas de Desarrollo
- **🐳 Docker + Docker Compose** - Contenedores de desarrollo
- **🔍 FontAwesome 6.4** - Iconos modernos
- **🎨 CSS Custom Properties** - Variables CSS personalizadas
- **📱 CSS Grid + Flexbox** - Layout responsive

## 🚀 Instalación y Configuración

### 📋 Prerequisitos

- **🐍 Python 3.11+**
- **🟢 Node.js 20+**
- **🐳 Docker y Docker Compose** (recomendado)
- **🗄️ PostgreSQL 16** (si no usas Docker)

### 🔧 Configuración Rápida con Docker

#### 1. **Clonar y Configurar**
```bash
git clone <URL_DEL_REPOSITORIO>
cd consulta-notas

# Levantar servicios completos
docker-compose up -d
```

#### 2. **Configurar Base de Datos**
```bash
# Ejecutar migraciones
docker-compose exec web python manage.py migrate

# Crear superusuario
docker-compose exec web python manage.py createsuperuser
```

#### 3. **Acceder al Sistema**
- **Frontend**: http://localhost:5173/
- **Backend API**: http://localhost:8000/api/
- **Admin Django**: http://localhost:8000/admin/

### 🎯 Configuración Manual

#### 1. **Backend Setup**
```bash
# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate  # Windows

# Instalar dependencias
pip install -r requirements.txt

# Configurar base de datos
createdb consulta_notas  # PostgreSQL

# Ejecutar migraciones
python manage.py migrate

# Inicializar configuración
python manage.py shell -c "
from gestion.models import ConfiguracionInstitucion
ConfiguracionInstitucion.objects.get_or_create(
    id=1,
    defaults={
        'nombre_institucion': 'Mi Institución Educativa',
        'periodo_lectivo_actual': '2025-2026'
    }
)
"

# Ejecutar servidor
python manage.py runserver
```

#### 2. **Frontend Setup**
```bash
cd frontend

# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

## 📊 Modelos de Datos

### 🏛️ ConfiguracionInstitucion
```python
class ConfiguracionInstitucion(models.Model):
    nombre_institucion = models.CharField(max_length=200, default='Institución Educativa')
    periodo_lectivo_actual = models.CharField(max_length=20, default='2025-2026')
    direccion = models.TextField(blank=True, null=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
```

### 👨‍🎓 Estudiante
```python
class Estudiante(models.Model):
    cedula = models.CharField(max_length=20, unique=True)  # Preserva ceros iniciales
    apellidos = models.CharField(max_length=100)
    nombres = models.CharField(max_length=100)
    curso = models.ForeignKey(Curso, on_delete=models.CASCADE)
```

### 🏫 Curso
```python
class Curso(models.Model):
    subnivel = models.CharField(max_length=100)  # Preparatoria, Elemental, Media, Superior, Bachillerato
    nombre = models.CharField(max_length=100)    # Primero, Segundo, Tercero
    paralelo = models.CharField(max_length=1)    # A, B, C
    
    # Propiedad calculada
    def total_estudiantes(self):
        return self.estudiante_set.count()
```

### 📊 Calificacion
```python
class Calificacion(models.Model):
    estudiante = models.ForeignKey(Estudiante, on_delete=models.CASCADE)
    asignatura = models.ForeignKey(Asignatura, on_delete=models.CASCADE)
    docente = models.ForeignKey(Docente, on_delete=models.CASCADE)
    periodo_lectivo = models.ForeignKey(PeriodoLectivo, on_delete=models.CASCADE)
    trimestre1 = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    trimestre2 = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    trimestre3 = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    promedio = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    supletorio = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    promedio_final = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    estado = models.CharField(max_length=20, blank=True, null=True)  # APROBADO/SUPLETORIO/REPROBADO
```

## 📁 Sistema de Carga Masiva

### 📋 Formato de Archivo Excel Requerido

**Archivo**: `*.xlsx` con hoja llamada **"R-FINAL"**

**Estructura de 16 columnas obligatorias**:

| Col | Nombre | Descripción | Ejemplo |
|-----|--------|-------------|---------|
| A | **N** | Número correlativo | 1, 2, 3... |
| B | **ID_STD** | Cédula del estudiante | 1234567890, 0987654321 |
| C | **APELLIDOS Y NOMBRES** | Nombre completo | GARCÍA LÓPEZ JUAN CARLOS |
| D | **SUBNIVEL** | Nivel educativo | Bachillerato, Superior, Media |
| E | **CURSO** | Nombre del curso | Primero, Segundo, Tercero |
| F | **PARALELO** | Paralelo del curso | A, B, C |
| G | **ASIGNATURA** | Nombre de la asignatura | Matemáticas, Física, Química |
| H | **DOCENTE** | Nombre del docente | PÉREZ MARÍA ELENA |
| I | **PERIODO LECTIVO** | Año académico | 2025-2026 |
| J | **TRIM-1** | Nota primer trimestre | 8.50 |
| K | **TRIM-2** | Nota segundo trimestre | 9.00 |
| L | **TRIM-3** | Nota tercer trimestre | 7.80 |
| M | **PROM** | Promedio de trimestres | 8.43 |
| N | **SUPL** | Nota supletorio | 9.50 |
| O | **PROMEDIO** | Promedio final | 8.97 |
| P | **ESTADO** | Estado final | APROBADO, SUPLETORIO, REPROBADO |

### 🔧 Características Avanzadas de la Carga

#### ✅ **Validaciones Automáticas**
- **📋 Estructura**: Verifica exactamente 16 columnas
- **🔢 Cédulas**: Preserva ceros iniciales (ej: 0804065621)
- **📚 Estudiantes**: Valida que existan en el sistema
- **🎯 Formato**: Detecta headers automáticamente

#### ⚙️ **Creación Automática**
- **📚 Asignaturas**: Crea automáticamente si no existen
- **👩‍🏫 Docentes**: Registra nuevos docentes automáticamente
- **📅 Períodos**: Crea períodos lectivos según configuración

#### 📊 **Reportes Detallados**
```json
{
  "total_procesados": 26,
  "insertados": 25,
  "actualizados": 0,
  "errores": [
    "Fila 26: Cédula 0108724677 no encontrada, pero hay estudiantes con nombre similar: VIVAS RANGEL RONALD DAVID. Verifique la cédula en el sistema."
  ]
}
```

### 🚀 Proceso de Carga

1. **📤 Subir Archivo**: Seleccionar archivo Excel desde la interfaz
2. **🔍 Validación**: Sistema verifica estructura y headers
3. **🔄 Procesamiento**: Línea por línea con manejo de errores
4. **📊 Reporte**: Resultado detallado con éxitos y errores
5. **✅ Confirmación**: Calificaciones disponibles inmediatamente

## 📊 API Endpoints

### Base URL: `http://localhost:8000/api/`

| Endpoint | Método | Descripción | Características |
|----------|--------|-------------|-----------------|
| `/estudiantes/` | GET, POST | Gestión de estudiantes | Filtros por subnivel, curso, paralelo |
| `/cursos/` | GET, POST | Gestión de cursos | Incluye conteo de estudiantes |
| `/asignaturas/` | GET, POST | Gestión de asignaturas | CRUD básico |
| `/docentes/` | GET, POST | Gestión de docentes | CRUD básico |
| `/calificaciones/` | GET, POST | Gestión de calificaciones | Vista completa con relaciones |
| `/calificaciones/carga-masiva/` | POST | Carga masiva desde Excel | Procesa archivos R-FINAL |
| `/configuracion/` | GET, PUT | Configuración institucional | Datos de la institución |

### 📋 Ejemplos de Uso

#### Obtener Estudiantes con Filtros
```bash
# Todos los estudiantes
GET /api/estudiantes/

# Por subnivel
GET /api/estudiantes/?subnivel=Bachillerato

# Por curso y paralelo
GET /api/estudiantes/?curso=Primero&paralelo=A
```

#### Carga Masiva de Calificaciones
```bash
curl -X POST -F "file=@archivo.xlsx" http://localhost:8000/api/calificaciones/carga-masiva/
```

## 🎨 Funcionalidades del Frontend

### 🏠 Dashboard Principal
- **📊 Estadísticas Dinámicas**: Contadores en tiempo real con animaciones
- **📈 Gráficos Interactivos**: Charts.js para visualización de datos
- **🚀 Accesos Rápidos**: Navegación directa a funciones principales
- **🎭 Diseño Hero**: Sección principal con información institucional

### 👨‍🎓 Gestión de Estudiantes
- **📋 Lista Avanzada**: Tabla responsive con paginación inteligente
- **🔍 Filtros Dependientes**: Subnivel → Curso → Paralelo
- **🔎 Búsqueda en Tiempo Real**: Filtro por nombre, apellido o cédula
- **📝 Formularios Validados**: Validación en tiempo real
- **📱 Responsive**: Adaptado para móviles

### 📊 Sistema de Calificaciones
- **📈 Vista Completa**: Todos los trimestres y promedios
- **🔍 Filtros Avanzados**: Por estudiante, asignatura, estado
- **📊 Estados Visuales**: Badges de colores por estado
- **📱 Tabla Responsive**: Scroll horizontal en móviles
- **📁 Carga Masiva**: Interfaz intuitiva para subir Excel

### ⚙️ Configuración Institucional
- **🏛️ Datos Institucionales**: Nombre, período, contacto
- **🔄 Cambios en Tiempo Real**: Reflejados inmediatamente
- **✅ Validación**: Campos requeridos y formatos
- **💾 Guardado Automático**: Feedback visual de estado

## 🎨 Diseño y UX

### 🌈 Esquema de Colores
- **🔵 Primario**: Azul moderno con gradientes
- **✅ Éxito**: Verde para acciones completadas
- **⚠️ Advertencia**: Amarillo para alertas
- **❌ Error**: Rojo para errores
- **ℹ️ Información**: Azul claro para datos

### 🎭 Componentes Modernos
- **📱 Cards**: Sombras suaves y hover effects
- **🔘 Botones**: Gradientes y transformaciones
- **📋 Tablas**: Striped con hover y estados
- **📝 Formularios**: Validación visual en tiempo real
- **🔄 Loading**: Spinners elegantes

### 📱 Responsive Design
- **📱 Mobile First**: Diseño optimizado para móviles
- **💻 Desktop Enhanced**: Funcionalidades adicionales en desktop
- **🖱️ Touch Friendly**: Botones y controles táctiles
- **⚡ Performance**: Transiciones y animaciones optimizadas

## 🧪 Testing

### Backend Tests
```bash
# Ejecutar todos los tests
python manage.py test

# Tests específicos
python manage.py test gestion.tests

# Con coverage
coverage run --source='.' manage.py test
coverage report --show-missing
```

### Frontend Tests
```bash
cd frontend

# Tests unitarios
npm run test

# Tests con coverage
npm run test:coverage

# Tests E2E
npm run cypress:run
```

## 📁 Estructura del Proyecto

```
consulta-notas/
├── 📁 backend/                     # Configuración Django
│   ├── settings.py                # Configuración principal
│   ├── urls.py                    # URLs principales
│   └── wsgi.py                    # WSGI para producción
├── 📁 gestion/                     # App principal Django
│   ├── 📄 models.py               # Modelos de datos
│   ├── 📄 serializers.py          # Serializers DRF
│   ├── 📄 views.py                # Views y API endpoints
│   ├── 📄 urls.py                 # URLs de la app
│   ├── 📄 admin.py                # Configuración del admin
│   └── 📁 migrations/             # Migraciones de BD
├── 📁 frontend/                    # Aplicación React
│   ├── 📁 src/
│   │   ├── 📁 components/         # Componentes React
│   │   │   ├── 📄 StudentList.jsx # Lista de estudiantes
│   │   │   ├── 📄 GradesList.jsx  # Lista de calificaciones
│   │   │   ├── 📄 CargaMasivaCalificaciones.jsx # Carga masiva
│   │   │   ├── 📄 ConfiguracionForm.jsx # Configuración
│   │   │   ├── 📄 Navbar.jsx      # Navegación principal
│   │   │   └── 📄 SearchFilter.jsx # Componente de filtros
│   │   ├── 📁 contexts/           # Context API
│   │   │   └── 📄 ConfigContext.jsx # Configuración global
│   │   ├── 📁 services/           # Servicios API
│   │   │   └── 📄 api.js          # Cliente HTTP
│   │   └── 📄 App.jsx             # Componente principal
│   ├── 📄 package.json            # Dependencias Node
│   └── 📄 vite.config.js          # Configuración Vite
├── 📄 docker-compose.yml          # Orquestación Docker
├── 📄 requirements.txt            # Dependencias Python
├── 📄 README.md                   # Esta documentación
└── 📄 .gitignore                  # Archivos ignorados
```

## 🚀 Deployment

### 🐳 Docker Production
```bash
# Build para producción
docker-compose -f docker-compose.prod.yml up --build

# Variables de entorno
export SECRET_KEY="tu-secret-key-segura"
export DEBUG=False
export DATABASE_URL="postgres://user:pass@host:5432/db"
```

### 🌐 Configuración Web Server
```nginx
# Nginx configuration
server {
    listen 80;
    server_name tu-dominio.com;
    
    location /api/ {
        proxy_pass http://localhost:8000;
    }
    
    location / {
        proxy_pass http://localhost:5173;
    }
}
```

## 📋 Roadmap

### 🎯 Versión 4.1 (Próxima)
- [ ] **📊 Reportes PDF**: Generación de boletines individuales
- [ ] **📈 Dashboard Analytics**: Estadísticas avanzadas con gráficos
- [ ] **🔔 Notificaciones**: Sistema de alertas para calificaciones bajas
- [ ] **📱 PWA**: Aplicación web progresiva
- [ ] **🔍 Búsqueda Global**: Búsqueda unificada en toda la app

### 🚀 Versión 4.2 (Futura)
- [ ] **👤 Sistema de Usuarios**: Roles para estudiantes, padres, docentes
- [ ] **📊 Reportes Masivos**: Exportación masiva de calificaciones
- [ ] **🔄 Sync API**: Sincronización con otros sistemas
- [ ] **📱 App Móvil**: Aplicación nativa React Native
- [ ] **🤖 AI Insights**: Análisis inteligente de rendimiento

## 🤝 Contribución

### 🔄 Proceso de Desarrollo
1. **🔀 Fork** el repositorio
2. **🌿 Crear rama**: `git checkout -b feature/nueva-funcionalidad`
3. **✏️ Desarrollar** siguiendo las convenciones del proyecto
4. **🧪 Ejecutar tests**: `npm run test && python manage.py test`
5. **📝 Commit**: `git commit -m "feat: descripción del cambio"`
6. **🚀 Push**: `git push origin feature/nueva-funcionalidad`
7. **📬 Pull Request**: Abrir PR con descripción detallada

### 📋 Estándares de Código
- **🐍 Python**: PEP 8, type hints recomendados
- **⚛️ JavaScript**: ESLint + Prettier
- **📝 Commits**: Conventional Commits
- **🧪 Tests**: Cobertura mínima 80%

## 🐛 Troubleshooting

### Problemas Comunes

#### 🔧 Error de Cédulas con Cero
```python
# ✅ Correcto - preserva ceros iniciales
df = pd.read_excel(file, sheet_name='R-FINAL', dtype={'ID_STD': str})
```

#### 📊 Calificaciones No Aparecen
```bash
# Verificar datos en la base
docker-compose exec web python manage.py shell -c "
from gestion.models import Calificacion
print(f'Total calificaciones: {Calificacion.objects.count()}')
"
```

#### 🌐 Error de CORS
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
```

## 📞 Soporte

### 🐛 Reportar Issues
- **GitHub Issues**: [Crear nuevo issue](https://github.com/tu-usuario/consulta-notas/issues)
- **Documentación**: Esta documentación y comentarios en código
- **Email**: soporte@sistema-academico.com

### 📚 Recursos Adicionales
- **Django DRF**: https://www.django-rest-framework.org/
- **React Docs**: https://react.dev/
- **Bootstrap**: https://getbootstrap.com/docs/5.3/

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  <strong>🎓 Sistema de Gestión Académica - Desarrollado con ❤️ para la educación moderna</strong>
</p>

<p align="center">
  <a href="#-características-principales">✨ Características</a> |
  <a href="#-carga-masiva">📁 Carga Masiva</a> |
  <a href="#-interfaz-moderna">🎨 Diseño Moderno</a> |
  <a href="#-api-endpoints">📊 API</a>
</p>