import { useState, useEffect } from 'react';
import { useConfig } from '../contexts/ConfigContext';

function ConfiguracionForm() {
  const { config, updateConfig, loading } = useConfig();
  const [formData, setFormData] = useState({
    nombre_institucion: '',
    periodo_lectivo_actual: '',
    direccion: '',
    telefono: '',
    email: ''
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (config) {
      setFormData(config);
    }
  }, [config]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      await updateConfig(formData);
      setMessage({ 
        type: 'success', 
        text: 'Configuración actualizada correctamente' 
      });
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Error al actualizar la configuración' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">
                <i className="fas fa-school me-2"></i>
                Configuración de la Institución
              </h4>
            </div>
            <div className="card-body">
              {message.text && (
                <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`}>
                  <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2`}></i>
                  {message.text}
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setMessage({ type: '', text: '' })}
                  ></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label htmlFor="nombre_institucion" className="form-label fw-bold">
                      <i className="fas fa-university me-2"></i>
                      Nombre de la Institución *
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="nombre_institucion"
                      name="nombre_institucion"
                      value={formData.nombre_institucion}
                      onChange={handleChange}
                      required
                      placeholder="Ingresa el nombre de la institución"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="periodo_lectivo_actual" className="form-label fw-bold">
                      <i className="fas fa-calendar-alt me-2"></i>
                      Período Lectivo Actual *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="periodo_lectivo_actual"
                      name="periodo_lectivo_actual"
                      value={formData.periodo_lectivo_actual}
                      onChange={handleChange}
                      required
                      placeholder="Ej: 2025-2026"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="telefono" className="form-label fw-bold">
                      <i className="fas fa-phone me-2"></i>
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="Número de teléfono"
                    />
                  </div>

                  <div className="col-md-12 mb-3">
                    <label htmlFor="email" className="form-label fw-bold">
                      <i className="fas fa-envelope me-2"></i>
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="correo@institucion.edu.ec"
                    />
                  </div>

                  <div className="col-md-12 mb-3">
                    <label htmlFor="direccion" className="form-label fw-bold">
                      <i className="fas fa-map-marker-alt me-2"></i>
                      Dirección
                    </label>
                    <textarea
                      className="form-control"
                      id="direccion"
                      name="direccion"
                      rows="3"
                      value={formData.direccion}
                      onChange={handleChange}
                      placeholder="Dirección completa de la institución"
                    ></textarea>
                  </div>
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Guardando...</span>
                        </span>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save me-2"></i>
                        Guardar Configuración
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Información adicional */}
          <div className="card mt-4">
            <div className="card-body">
              <h6 className="text-muted mb-3">
                <i className="fas fa-info-circle me-2"></i>
                Información
              </h6>
              <ul className="list-unstyled small text-muted">
                <li>• Los campos marcados con (*) son obligatorios</li>
                <li>• El nombre de la institución aparecerá en el encabezado de todas las páginas</li>
                <li>• El período lectivo actual se mostrará en reportes y documentos</li>
                <li>• Esta configuración se aplicará inmediatamente en toda la aplicación</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfiguracionForm;