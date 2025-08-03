from rest_framework import serializers
from .models import Estudiante, Curso, Asignatura, Docente, Calificacion, PeriodoLectivo, ConfiguracionInstitucion

class CursoSerializer(serializers.ModelSerializer):
    total_estudiantes = serializers.SerializerMethodField()
    
    class Meta:
        model = Curso
        fields = ['id', 'subnivel', 'nombre', 'paralelo', 'total_estudiantes']
    
    def get_total_estudiantes(self, obj):
        return obj.estudiante_set.count()

class AsignaturaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asignatura
        fields = '__all__'

class DocenteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Docente
        fields = '__all__'

class PeriodoLectivoSerializer(serializers.ModelSerializer):
    class Meta:
        model = PeriodoLectivo
        fields = '__all__'

class ConfiguracionInstitucionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConfiguracionInstitucion
        fields = '__all__'

class EstudianteSerializer(serializers.ModelSerializer):
    curso = CursoSerializer()

    class Meta:
        model = Estudiante
        fields = '__all__'

class CalificacionSerializer(serializers.ModelSerializer):
    estudiante = EstudianteSerializer()
    asignatura = AsignaturaSerializer()
    docente = DocenteSerializer()
    periodo_lectivo = PeriodoLectivoSerializer()

    class Meta:
        model = Calificacion
        fields = '__all__'
