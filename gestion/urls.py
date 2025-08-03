from django.urls import path
from . import views

urlpatterns = [
    path('estudiantes/', views.EstudianteList.as_view(), name='estudiante-list'),
    path('cursos/', views.CursoList.as_view(), name='curso-list'),
    path('asignaturas/', views.AsignaturaList.as_view(), name='asignatura-list'),
    path('docentes/', views.DocenteList.as_view(), name='docente-list'),
    path('calificaciones/', views.CalificacionList.as_view(), name='calificacion-list'),
    path('calificaciones/carga-masiva/', views.carga_masiva_calificaciones, name='carga-masiva-calificaciones'),
    path('configuracion/', views.configuracion_institucion, name='configuracion-institucion'),
]
