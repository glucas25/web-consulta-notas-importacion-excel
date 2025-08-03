
from django.db import models

class ConfiguracionInstitucion(models.Model):
    nombre_institucion = models.CharField(max_length=200, default='Institución Educativa')
    periodo_lectivo_actual = models.CharField(max_length=20, default='2025-2026')
    direccion = models.TextField(blank=True, null=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    
    class Meta:
        verbose_name = 'Configuración de la Institución'
        verbose_name_plural = 'Configuración de la Institución'
    
    def __str__(self):
        return f'{self.nombre_institucion} - {self.periodo_lectivo_actual}'
    
    @classmethod
    def get_config(cls):
        config, created = cls.objects.get_or_create(
            id=1,
            defaults={
                'nombre_institucion': 'Institución Educativa',
                'periodo_lectivo_actual': '2025-2026'
            }
        )
        return config

class PeriodoLectivo(models.Model):
    nombre = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre

class Curso(models.Model):
    subnivel = models.CharField(max_length=100)
    nombre = models.CharField(max_length=100)
    paralelo = models.CharField(max_length=1)

    def __str__(self):
        return f'{self.nombre} "{self.paralelo}"'

class Asignatura(models.Model):
    nombre = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre

class Docente(models.Model):
    nombre = models.CharField(max_length=200, unique=True)

    def __str__(self):
        return self.nombre

class Estudiante(models.Model):
    cedula = models.CharField(max_length=20, unique=True)
    apellidos = models.CharField(max_length=100)
    nombres = models.CharField(max_length=100)
    curso = models.ForeignKey(Curso, on_delete=models.CASCADE)

    def __str__(self):
        return f'{self.apellidos} {self.nombres}'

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
    estado = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f'{self.estudiante} - {self.asignatura}'

