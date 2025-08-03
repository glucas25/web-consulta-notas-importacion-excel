from django.contrib import admin
from .models import Estudiante, Curso, Asignatura, Docente, Calificacion, PeriodoLectivo, ConfiguracionInstitucion

@admin.register(ConfiguracionInstitucion)
class ConfiguracionInstitucionAdmin(admin.ModelAdmin):
    list_display = ['nombre_institucion', 'periodo_lectivo_actual']
    
    def has_add_permission(self, request):
        # Solo permitir una instancia de configuración
        return not ConfiguracionInstitucion.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # No permitir eliminar la configuración
        return False

@admin.register(Estudiante)
class EstudianteAdmin(admin.ModelAdmin):
    list_display = ['cedula', 'apellidos', 'nombres', 'curso']
    list_filter = ['curso']
    search_fields = ['cedula', 'apellidos', 'nombres']

@admin.register(Curso)
class CursoAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'subnivel', 'paralelo']
    list_filter = ['subnivel']

@admin.register(Asignatura)
class AsignaturaAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(Docente)
class DocenteAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(PeriodoLectivo)
class PeriodoLectivoAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(Calificacion)
class CalificacionAdmin(admin.ModelAdmin):
    list_display = ['estudiante', 'asignatura', 'docente', 'periodo_lectivo', 'promedio_final']
    list_filter = ['asignatura', 'periodo_lectivo', 'estado']
    search_fields = ['estudiante__apellidos', 'estudiante__nombres']
