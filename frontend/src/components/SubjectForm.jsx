import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { subjectService, teacherService } from '../services/api';

function SubjectForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    area: '',
    horas_semanales: '',
    docente: '',
    activo: true,
    descripcion: '',
  });

  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const areas = [
    'Matemáticas',
    'Lengua y Literatura',
    'Ciencias Naturales',
    'Ciencias Sociales',
    'Inglés',
    'Educación Física',
    'Educación Cultural y Artística',
    'Emprendimiento y Gestión',
    'Filosofía',
    'Química',
    'Física',
    'Biología',
    'Historia',
    'Geografía',
    'Educación para la Ciudadanía',
  ];

  useEffect(() => {
    loadTeachers();
    if (isEdit) {
      loadSubject();
    }
  }, [id, isEdit]);

  const loadTeachers = async () => {
    try {
      const response = await teacherService.getAll();
      setTeachers(response.data);
    } catch (error) {
      console.error('Error loading teachers:', error);
    }
  };

  const loadSubject = async () => {
    try {
      setLoading(true);
      const response = await subjectService.getById(id);
      const subject = response.data;
      setFormData({
        nombre: subject.nombre,
        codigo: subject.codigo || '',
        area: subject.area || '',
        horas_semanales: subject.horas_semanales || '',
        docente: subject.docente || '',
        activo: subject.activo !== false,
        descripcion: subject.descripcion || '',
      });
    } catch (error) {
      setError('Error al cargar los datos de la asignatura');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const dataToSend = {
        ...formData,
        horas_semanales: formData.horas_semanales ? parseInt(formData.horas_semanales) : null,
      };

      if (isEdit) {
        await subjectService.update(id, dataToSend);
      } else {
        await subjectService.create(dataToSend);
      }
      navigate('/asignaturas');
    } catch (error) {
      setError('Error al guardar la asignatura');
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
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>{isEdit ? 'Editar Asignatura' : 'Nueva Asignatura'}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-8 mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre de la Asignatura *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                      placeholder="Ej: Matemática, Lengua y Literatura"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="codigo" className="form-label">Código</label>
                    <input
                      type="text"
                      className="form-control"
                      id="codigo"
                      name="codigo"
                      value={formData.codigo}
                      onChange={handleChange}
                      placeholder="Ej: MAT001"
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="area" className="form-label">Área *</label>
                    <select
                      className="form-select"
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar área</option>
                      {areas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-3 mb-3">
                    <label htmlFor="horas_semanales" className="form-label">Horas Semanales</label>
                    <input
                      type="number"
                      className="form-control"
                      id="horas_semanales"
                      name="horas_semanales"
                      value={formData.horas_semanales}
                      onChange={handleChange}
                      min="1"
                      max="10"
                      placeholder="Ej: 5"
                    />
                  </div>
                  <div className="col-md-3 mb-3">
                    <div className="form-check mt-4">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="activo"
                        name="activo"
                        checked={formData.activo}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="activo">
                        Asignatura Activa
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="docente" className="form-label">Docente Asignado</label>
                  <select
                    className="form-select"
                    id="docente"
                    name="docente"
                    value={formData.docente}
                    onChange={handleChange}
                  >
                    <option value="">Sin asignar</option>
                    {teachers.map((teacher) => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.nombre} {teacher.apellido} - {teacher.especialidad || 'Sin especialidad'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="descripcion" className="form-label">Descripción</label>
                  <textarea
                    className="form-control"
                    id="descripcion"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Descripción opcional de la asignatura..."
                  ></textarea>
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/asignaturas')}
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

export default SubjectForm;