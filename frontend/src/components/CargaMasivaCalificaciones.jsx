import { useState } from 'react';
import { useConfig } from '../contexts/ConfigContext';

function CargaMasivaCalificaciones() {
  const { config } = useConfig();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState([]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validar que sea un archivo Excel
      const allowedTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ];
      
      if (allowedTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
        setErrors([]);
      } else {
        setErrors(['Por favor selecciona un archivo Excel válido (.xls o .xlsx)']);
        setFile(null);
      }
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setErrors(['Por favor selecciona un archivo Excel']);
      return;
    }

    setLoading(true);
    setErrors([]);
    setResults(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/api/calificaciones/carga-masiva/', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setResults(data);
      } else {
        setErrors(data.errors || ['Error al procesar el archivo']);
      }
    } catch (error) {
      setErrors(['Error de conexión al servidor']);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFile(null);
    setResults(null);
    setErrors([]);
    document.getElementById('fileInput').value = '';
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">
                <i className="fas fa-file-excel me-2"></i>
                Carga Masiva de Calificaciones
              </h4>
              <small className="d-block mt-1">
                Período: {config.periodo_lectivo_actual}
              </small>
            </div>
            <div className="card-body">
              {/* Instrucciones */}
              <div className="alert alert-info">
                <h6 className="alert-heading">
                  <i className="fas fa-info-circle me-2"></i>
                  Instrucciones para la carga
                </h6>
                <ul className="mb-0">
                  <li>El archivo debe ser Excel (.xls o .xlsx)</li>
                  <li>Debe contener una hoja llamada <strong>"R-FINAL"</strong></li>
                  <li>El archivo debe tener exactamente <strong>16 columnas</strong> en el siguiente orden:</li>
                  <ul>
                    <li>Columna A: <strong>N</strong> (número correlativo)</li>
                    <li>Columna B: <strong>ID_STD</strong> (cédula del estudiante)</li>
                    <li>Columna C: <strong>APELLIDOS Y NOMBRES</strong> (nombre completo)</li>
                    <li>Columna D: <strong>SUBNIVEL</strong> (ej: Bachillerato)</li>
                    <li>Columna E: <strong>CURSO</strong> (ej: Primero)</li>
                    <li>Columna F: <strong>PARALELO</strong> (ej: A)</li>
                    <li>Columna G: <strong>ASIGNATURA</strong> (ej: Matemáticas)</li>
                    <li>Columna H: <strong>DOCENTE</strong> (nombre del docente)</li>
                    <li>Columna I: <strong>PERIODO LECTIVO</strong> (ej: 2025-2026)</li>
                    <li>Columna J: <strong>TRIM-1</strong> (nota del primer trimestre)</li>
                    <li>Columna K: <strong>TRIM-2</strong> (nota del segundo trimestre)</li>
                    <li>Columna L: <strong>TRIM-3</strong> (nota del tercer trimestre)</li>
                    <li>Columna M: <strong>PROM</strong> (promedio de trimestres)</li>
                    <li>Columna N: <strong>SUPL</strong> (nota supletorio, opcional)</li>
                    <li>Columna O: <strong>PROMEDIO</strong> (promedio final)</li>
                    <li>Columna P: <strong>ESTADO</strong> (APROBADO/SUPLETORIO/REPROBADO)</li>
                  </ul>
                  <li><strong>Importante:</strong> Los estudiantes deben estar previamente registrados en el sistema</li>
                </ul>
              </div>

              {/* Selector de archivo */}
              <div className="mb-4">
                <label htmlFor="fileInput" className="form-label fw-bold">
                  <i className="fas fa-upload me-2"></i>
                  Seleccionar archivo Excel
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="fileInput"
                  accept=".xlsx,.xls"
                  onChange={handleFileChange}
                />
                {file && (
                  <div className="mt-2">
                    <small className="text-success">
                      <i className="fas fa-check me-1"></i>
                      Archivo seleccionado: {file.name}
                    </small>
                  </div>
                )}
              </div>

              {/* Errores */}
              {errors.length > 0 && (
                <div className="alert alert-danger">
                  <h6><i className="fas fa-exclamation-triangle me-2"></i>Errores encontrados:</h6>
                  <ul className="mb-0">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Resultados */}
              {results && (
                <div className="alert alert-success">
                  <h6><i className="fas fa-check-circle me-2"></i>Carga completada exitosamente</h6>
                  <p className="mb-2">
                    <strong>Registros procesados:</strong> {results.total_procesados || 0}
                  </p>
                  <p className="mb-2">
                    <strong>Registros insertados:</strong> {results.insertados || 0}
                  </p>
                  <p className="mb-0">
                    <strong>Registros actualizados:</strong> {results.actualizados || 0}
                  </p>
                  {results.errores && results.errores.length > 0 && (
                    <div className="mt-3">
                      <h6>Errores en algunos registros:</h6>
                      <ul className="mb-0">
                        {results.errores.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Botones */}
              <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                {(results || errors.length > 0) && (
                  <button
                    type="button"
                    className="btn btn-secondary me-md-2"
                    onClick={resetForm}
                  >
                    <i className="fas fa-redo me-2"></i>
                    Cargar Otro Archivo
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-success btn-lg"
                  onClick={handleUpload}
                  disabled={!file || loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status">
                        <span className="visually-hidden">Procesando...</span>
                      </span>
                      Procesando...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-upload me-2"></i>
                      Cargar Calificaciones
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Plantilla de descarga */}
          <div className="card mt-4">
            <div className="card-body">
              <h6 className="text-muted mb-3">
                <i className="fas fa-download me-2"></i>
                Plantilla de Excel
              </h6>
              <p className="text-muted mb-3">
                Si necesitas una plantilla para organizar tus datos, puedes descargar un archivo de ejemplo:
              </p>
              <a 
                href="/plantilla-calificaciones.xlsx" 
                className="btn btn-outline-primary"
                download
              >
                <i className="fas fa-file-excel me-2"></i>
                Descargar Plantilla
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CargaMasivaCalificaciones;