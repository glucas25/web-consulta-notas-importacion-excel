import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { teacherService } from '../services/api';

function TeacherForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    cedula: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    direccion: '',
    fecha_nacimiento: '',
    especialidad: '',
    titulo: '',
    fecha_ingreso: '',
    activo: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const especialidades = [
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
    'Informática',
    'Psicología Educativa',
  ];

  useEffect(() => {
    if (isEdit) {
      loadTeacher();
    }
  }, [id, isEdit]);

  const loadTeacher = async () => {
    try {
      setLoading(true);
      const response = await teacherService.getById(id);
      const teacher = response.data;
      setFormData({
        cedula: teacher.cedula,
        nombre: teacher.nombre,
        apellido: teacher.apellido,
        email: teacher.email || '',
        telefono: teacher.telefono || '',
        direccion: teacher.direccion || '',
        fecha_nacimiento: teacher.fecha_nacimiento || '',
        especialidad: teacher.especialidad || '',
        titulo: teacher.titulo || '',
        fecha_ingreso: teacher.fecha_ingreso || '',
        activo: teacher.activo !== false,
      });
    } catch (error) {
      setError('Error al cargar los datos del docente');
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
      if (isEdit) {
        await teacherService.update(id, formData);
      } else {
        await teacherService.create(formData);
      }
      navigate('/docentes');
    } catch (error) {
      setError('Error al guardar el docente');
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
        <div className="col-md-10">
          <div className="card">
            <div className="card-header">
              <h3>{isEdit ? 'Editar Docente' : 'Nuevo Docente'}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label htmlFor="cedula" className="form-label">Cédula *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="cedula"
                      name="cedula"
                      value={formData.cedula}
                      onChange={handleChange}
                      required
                      disabled={isEdit}
                      placeholder="1234567890"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="apellido" className="form-label">Apellido *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="apellido"
                      name="apellido"
                      value={formData.apellido}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="docente@email.com"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="telefono" className="form-label">Teléfono</label>
                    <input
                      type="text"
                      className="form-control"
                      id="telefono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="0987654321"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="direccion" className="form-label">Dirección</label>
                  <input
                    type="text"
                    className="form-control"
                    id="direccion"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    placeholder="Dirección completa"
                  />
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label htmlFor="fecha_nacimiento" className="form-label">Fecha de Nacimiento</label>
                    <input
                      type="date"
                      className="form-control"
                      id="fecha_nacimiento"
                      name="fecha_nacimiento"
                      value={formData.fecha_nacimiento}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="fecha_ingreso" className="form-label">Fecha de Ingreso</label>
                    <input
                      type="date"
                      className="form-control"
                      id="fecha_ingreso"
                      name="fecha_ingreso"
                      value={formData.fecha_ingreso}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-4 mb-3">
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
                        Docente Activo
                      </label>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="especialidad" className="form-label">Especialidad</label>
                    <select
                      className="form-select"
                      id="especialidad"
                      name="especialidad"
                      value={formData.especialidad}
                      onChange={handleChange}
                    >
                      <option value="">Seleccionar especialidad</option>
                      {especialidades.map((especialidad) => (
                        <option key={especialidad} value={especialidad}>
                          {especialidad}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="titulo" className="form-label">Título Académico</label>
                    <input
                      type="text"
                      className="form-control"
                      id="titulo"
                      name="titulo"
                      value={formData.titulo}
                      onChange={handleChange}
                      placeholder="Ej: Licenciado en Matemáticas"
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/docentes')}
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

export default TeacherForm;