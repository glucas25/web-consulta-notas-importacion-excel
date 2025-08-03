import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { courseService } from '../services/api';

function CourseForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nombre: '',
    nivel: '',
    paralelo: '',
    periodo_lectivo: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      loadCourse();
    }
  }, [id, isEdit]);

  const loadCourse = async () => {
    try {
      setLoading(true);
      const response = await courseService.getById(id);
      const course = response.data;
      setFormData({
        nombre: course.nombre,
        nivel: course.nivel,
        paralelo: course.paralelo,
        periodo_lectivo: course.periodo_lectivo || '',
      });
    } catch (error) {
      setError('Error al cargar los datos del curso');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await courseService.update(id, formData);
      } else {
        await courseService.create(formData);
      }
      navigate('/cursos');
    } catch (error) {
      setError('Error al guardar el curso');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h3>{isEdit ? 'Editar Curso' : 'Nuevo Curso'}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label">Nombre del Curso *</label>
                  <input
                    type="text"
                    className="form-control"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Ej: 1ro Bachillerato General Unificado"
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="nivel" className="form-label">Nivel *</label>
                    <select
                      className="form-select"
                      id="nivel"
                      name="nivel"
                      value={formData.nivel}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar nivel</option>
                      <option value="1BGU">1ro BGU</option>
                      <option value="2BGU">2do BGU</option>
                      <option value="3BGU">3ro BGU</option>
                      <option value="8EGB">8vo EGB</option>
                      <option value="9EGB">9no EGB</option>
                      <option value="10EGB">10mo EGB</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="paralelo" className="form-label">Paralelo *</label>
                    <select
                      className="form-select"
                      id="paralelo"
                      name="paralelo"
                      value={formData.paralelo}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar paralelo</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                      <option value="E">E</option>
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="periodo_lectivo" className="form-label">Período Lectivo</label>
                  <input
                    type="text"
                    className="form-control"
                    id="periodo_lectivo"
                    name="periodo_lectivo"
                    value={formData.periodo_lectivo}
                    onChange={handleChange}
                    placeholder="Ej: 2024-2025"
                  />
                  <div className="form-text">
                    Opcional. Si no se especifica, se asignará automáticamente.
                  </div>
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/cursos')}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseForm;