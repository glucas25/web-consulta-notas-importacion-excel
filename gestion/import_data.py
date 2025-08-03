import pandas as pd
from .models import Estudiante, Curso, Asignatura, PeriodoLectivo, Calificacion, Docente
import numpy as np
from datetime import datetime

def import_data(files):
    # Importar calificaciones desde archivos de notas
    for filename, file_content in files.items():
        if filename.endswith('.xlsx'):
            try:
                excel_file = pd.ExcelFile(file_content)
                if 'R-FINAL' in excel_file.sheet_names:
                    df_calificaciones = pd.read_excel(file_content, sheet_name='R-FINAL')
                else:
                    continue
            except Exception as e:
                print(f"Error procesando archivo {filename}: {e}")
                continue

            for index, row in df_calificaciones.iterrows():
                # Obtener o crear PeriodoLectivo
                periodo_lectivo, created = PeriodoLectivo.objects.get_or_create(
                    nombre=row['PERIODO LECTIVO']
                )

                # Obtener o crear Asignatura
                asignatura, created = Asignatura.objects.get_or_create(
                    nombre=row['ASIGNATURA']
                )

                # Obtener o crear Docente
                docente, created = Docente.objects.get_or_create(
                    nombre=row['DOCENTE']
                )

                # Obtener o crear Estudiante
                full_name = row['APELLIDOS Y NOMBRES'].split()
                apellidos = " ".join(full_name[:2])
                nombres = " ".join(full_name[2:])

                curso, curso_created = Curso.objects.get_or_create(
                    subnivel=row['SUBNIVEL'],
                    nombre=row['CURSO'],
                    paralelo=row['PARALELO']
                )

                estudiante, created = Estudiante.objects.get_or_create(
                    cedula=str(row['ID_STD']),
                    defaults={
                        'apellidos': apellidos,
                        'nombres': nombres,
                        'curso': curso,
                    }
                )

                if created:
                    print(f"Estudiante '{row['APELLIDOS Y NOMBRES']}' creado desde archivo {filename}")

                # Crear Calificacion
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