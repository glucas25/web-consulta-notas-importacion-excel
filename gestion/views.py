from rest_framework import generics, status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from django.db import transaction
import pandas as pd
import logging
from decimal import Decimal, InvalidOperation
from .models import Estudiante, Curso, Asignatura, Docente, Calificacion, ConfiguracionInstitucion, PeriodoLectivo
from .serializers import EstudianteSerializer, CursoSerializer, AsignaturaSerializer, DocenteSerializer, CalificacionSerializer, ConfiguracionInstitucionSerializer

logger = logging.getLogger(__name__)

class EstudianteList(generics.ListCreateAPIView):
    queryset = Estudiante.objects.all()
    serializer_class = EstudianteSerializer

class CursoList(generics.ListCreateAPIView):
    queryset = Curso.objects.all()
    serializer_class = CursoSerializer

class AsignaturaList(generics.ListCreateAPIView):
    queryset = Asignatura.objects.all()
    serializer_class = AsignaturaSerializer

class DocenteList(generics.ListCreateAPIView):
    queryset = Docente.objects.all()
    serializer_class = DocenteSerializer

class CalificacionList(generics.ListCreateAPIView):
    queryset = Calificacion.objects.all()
    serializer_class = CalificacionSerializer

@api_view(['GET', 'PUT'])
def configuracion_institucion(request):
    config = ConfiguracionInstitucion.get_config()
    
    if request.method == 'GET':
        serializer = ConfiguracionInstitucionSerializer(config)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = ConfiguracionInstitucionSerializer(config, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def carga_masiva_calificaciones(request):
    """Carga masiva de calificaciones desde archivo Excel"""
    
    if 'file' not in request.FILES:
        return Response({'errors': ['No se ha enviado ningún archivo']}, status=status.HTTP_400_BAD_REQUEST)
    
    file = request.FILES['file']
    
    # Validar tipo de archivo
    if not file.name.endswith(('.xlsx', '.xls')):
        return Response({'errors': ['El archivo debe ser Excel (.xlsx o .xls)']}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        # Leer archivo Excel buscando la hoja R-FINAL
        # IMPORTANTE: Leer la columna de cédula como texto para preservar ceros iniciales
        try:
            df = pd.read_excel(file, sheet_name='R-FINAL', dtype={'ID_STD': str})
            # Si no tiene header, especificar por posición
            if 'ID_STD' not in df.columns:
                df = pd.read_excel(file, sheet_name='R-FINAL', dtype={1: str})  # Columna 1 es ID_STD
        except ValueError:
            return Response({'errors': ['No se encontró la hoja "R-FINAL" en el archivo Excel']}, status=status.HTTP_400_BAD_REQUEST)
        
        # Verificar estructura del archivo
        if len(df.columns) < 16:
            return Response({
                'errors': [
                    f'Estructura incorrecta: El archivo debe tener exactamente 16 columnas, pero tiene {len(df.columns)}.',
                    'Columnas esperadas: N, ID_STD, APELLIDOS Y NOMBRES, SUBNIVEL, CURSO, PARALELO, ASIGNATURA, DOCENTE, PERIODO LECTIVO, TRIM-1, TRIM-2, TRIM-3, PROM, SUPL, PROMEDIO, ESTADO',
                    f'Columnas encontradas: {list(df.columns)}'
                ]
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Mapear columnas según la estructura real del archivo
        columnas_esperadas = [
            'numero', 'cedula', 'nombres_completos', 'subnivel', 'curso', 'paralelo',
            'asignatura', 'docente', 'periodo_lectivo', 'trimestre1', 'trimestre2', 
            'trimestre3', 'promedio', 'supletorio', 'promedio_final', 'estado'
        ]
        
        # Verificar si la primera fila contiene headers
        primera_fila = df.iloc[0].tolist() if len(df) > 0 else []
        headers_esperados = ['N', 'ID_STD', 'APELLIDOS Y NOMBRES', 'SUBNIVEL', 'CURSO', 'PARALELO', 
                           'ASIGNATURA', 'DOCENTE', 'PERIODO LECTIVO', 'TRIM-1', 'TRIM-2', 'TRIM-3', 
                           'PROM', 'SUPL', 'PROMEDIO', 'ESTADO']
        
        tiene_headers = any(str(cell).strip() in headers_esperados for cell in primera_fila)
        
        if tiene_headers:
            # Si tiene headers, usar la primera fila como nombres de columnas
            df.columns = columnas_esperadas[:len(df.columns)]
            df = df.iloc[1:].reset_index(drop=True)  # Saltar la fila de headers
        else:
            # Si no tiene headers, asignar nombres por posición
            df.columns = columnas_esperadas[:len(df.columns)]
        
        # Obtener configuración para el período lectivo
        config = ConfiguracionInstitucion.get_config()
        periodo, created = PeriodoLectivo.objects.get_or_create(
            nombre=config.periodo_lectivo_actual
        )
        
        resultados = {
            'total_procesados': 0,
            'insertados': 0,
            'actualizados': 0,
            'errores': []
        }
        
        with transaction.atomic():
            for index, row in df.iterrows():
                try:
                    # Saltar filas vacías o de header
                    if (pd.isna(row['cedula']) or 
                        str(row['cedula']).strip() == '' or 
                        str(row['cedula']).strip() == 'ID_STD'):
                        continue
                    
                    resultados['total_procesados'] += 1
                    
                    # Buscar estudiante por cédula (preservar formato original)
                    cedula_raw = row['cedula']
                    cedula = str(cedula_raw).strip()
                    
                    # Si la cédula no tiene 10 dígitos y no empieza con 0, agregar ceros al inicio
                    if len(cedula) < 10 and cedula.isdigit():
                        cedula = cedula.zfill(10)  # Completar con ceros a la izquierda hasta 10 dígitos
                    
                    try:
                        estudiante = Estudiante.objects.get(cedula=cedula)
                    except Estudiante.DoesNotExist:
                        # Intentar buscar por nombre completo si no se encuentra por cédula
                        nombres_completos = str(row['nombres_completos']).strip()
                        estudiantes_por_nombre = Estudiante.objects.filter(
                            apellidos__icontains=nombres_completos.split()[0] if nombres_completos else ''
                        )
                        
                        if estudiantes_por_nombre.exists():
                            resultados['errores'].append(
                                f'Fila {index + 2}: Cédula {cedula} no encontrada, pero hay estudiantes con nombre similar: {nombres_completos}. '
                                f'Verifique la cédula en el sistema.'
                            )
                        else:
                            resultados['errores'].append(
                                f'Fila {index + 2}: Estudiante con cédula {cedula} y nombre "{nombres_completos}" no encontrado en el sistema'
                            )
                        continue
                    
                    # Obtener o crear asignatura
                    asignatura_nombre = str(row['asignatura']).strip()
                    if asignatura_nombre == 'nan' or asignatura_nombre == '':
                        resultados['errores'].append(f'Fila {index + 2}: Asignatura vacía')
                        continue
                    
                    asignatura, _ = Asignatura.objects.get_or_create(
                        nombre=asignatura_nombre
                    )
                    
                    # Obtener o crear docente
                    docente_nombre = str(row['docente']).strip()
                    if docente_nombre == 'nan' or docente_nombre == '':
                        docente_nombre = 'Sin asignar'
                    
                    docente, _ = Docente.objects.get_or_create(
                        nombre=docente_nombre
                    )
                    
                    # Procesar calificaciones
                    def safe_decimal(value):
                        if pd.isna(value) or str(value).strip() == '':
                            return None
                        try:
                            return Decimal(str(value).replace(',', '.'))
                        except (InvalidOperation, ValueError):
                            return None
                    
                    trimestre1 = safe_decimal(row['trimestre1'])
                    trimestre2 = safe_decimal(row['trimestre2'])
                    trimestre3 = safe_decimal(row['trimestre3'])
                    promedio = safe_decimal(row['promedio'])
                    supletorio = safe_decimal(row['supletorio'])
                    promedio_final = safe_decimal(row['promedio_final'])
                    estado = str(row['estado']).strip() if not pd.isna(row['estado']) else ''
                    
                    # Crear o actualizar calificación
                    calificacion, created = Calificacion.objects.update_or_create(
                        estudiante=estudiante,
                        asignatura=asignatura,
                        docente=docente,
                        periodo_lectivo=periodo,
                        defaults={
                            'trimestre1': trimestre1,
                            'trimestre2': trimestre2,
                            'trimestre3': trimestre3,
                            'promedio': promedio,
                            'supletorio': supletorio,
                            'promedio_final': promedio_final,
                            'estado': estado
                        }
                    )
                    
                    if created:
                        resultados['insertados'] += 1
                    else:
                        resultados['actualizados'] += 1
                        
                except Exception as e:
                    error_msg = f'Fila {index + 2} (Cédula: {cedula}): {str(e)}'
                    resultados['errores'].append(error_msg)
                    logger.error(f'Error procesando fila {index + 2}: {str(e)}')
                    continue
        
        return Response(resultados, status=status.HTTP_200_OK)
        
    except Exception as e:
        logger.error(f'Error en carga masiva: {str(e)}')
        return Response({'errors': [f'Error al procesar archivo: {str(e)}']}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
