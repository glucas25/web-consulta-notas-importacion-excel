from django.test import TestCase
from .models import PeriodoLectivo, Curso, Asignatura, Docente, Estudiante, Calificacion
from decimal import Decimal

class EstudianteModelTest(TestCase):
    def setUp(self):
        self.curso = Curso.objects.create(
            subnivel="1 BGU",
            nombre="PRIMERO DE BACHILLERATO GENERAL UNIFICADO",
            paralelo="A"
        )
    
    def test_estudiante_creation(self):
        """Test que se puede crear un estudiante correctamente con campos simplificados"""
        estudiante = Estudiante.objects.create(
            cedula="1234567890",
            nombres="Juan Carlos",
            apellidos="Pérez López",
            curso=self.curso
        )
        self.assertEqual(estudiante.cedula, "1234567890")
        self.assertEqual(estudiante.nombres, "Juan Carlos")
        self.assertEqual(estudiante.apellidos, "Pérez López")
        self.assertEqual(estudiante.curso, self.curso)
        self.assertEqual(str(estudiante), "Pérez López Juan Carlos")

    def test_estudiante_unique_cedula(self):
        """Test que la cédula del estudiante es única"""
        Estudiante.objects.create(
            cedula="1234567890",
            nombres="Juan",
            apellidos="Pérez",
            curso=self.curso
        )
        
        with self.assertRaises(Exception):
            Estudiante.objects.create(
                cedula="1234567890",
                nombres="María",
                apellidos="González",
                curso=self.curso
            )

class CalificacionModelTest(TestCase):
    def setUp(self):
        self.periodo = PeriodoLectivo.objects.create(nombre="2024-2025")
        self.curso = Curso.objects.create(
            subnivel="1 BGU",
            nombre="PRIMERO DE BACHILLERATO GENERAL UNIFICADO",
            paralelo="A"
        )
        self.docente = Docente.objects.create(nombre="María González")
        self.asignatura = Asignatura.objects.create(nombre="Matemáticas")
        self.estudiante = Estudiante.objects.create(
            cedula="1234567890",
            nombres="Juan Carlos",
            apellidos="Pérez López",
            curso=self.curso
        )
    
    def test_calificacion_creation(self):
        """Test que se puede crear una calificación correctamente"""
        calificacion = Calificacion.objects.create(
            estudiante=self.estudiante,
            asignatura=self.asignatura,
            docente=self.docente,
            periodo_lectivo=self.periodo,
            trimestre1=Decimal('8.50'),
            trimestre2=Decimal('9.00'),
            trimestre3=Decimal('8.75'),
            promedio=Decimal('8.75'),
            estado="APROBADO"
        )
        self.assertEqual(calificacion.estudiante, self.estudiante)
        self.assertEqual(calificacion.asignatura, self.asignatura)
        self.assertEqual(calificacion.trimestre1, Decimal('8.50'))
        self.assertEqual(calificacion.estado, "APROBADO")
        self.assertIn("Pérez López Juan Carlos", str(calificacion))
        self.assertIn("Matemáticas", str(calificacion))