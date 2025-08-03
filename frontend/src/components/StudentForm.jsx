import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService, courseService } from '../services/api';
import { useNotification } from './NotificationSystem';

function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { showSuccess, showError } = useNotification();

  const [formData, setFormData] = useState({
    cedula: '',
    nombres: '',
    apellidos: '',
    curso: '',
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    loadCourses();
    if (isEdit) {
      loadStudent();
    }
  }, [id, isEdit]);

  const loadCourses = async () => {
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  const loadStudent = async () => {
    try {
      setLoading(true);
      const response = await studentService.getById(id);
      const student = response.data;
      setFormData({
        cedula: student.cedula,
        nombres: student.nombres,
        apellidos: student.apellidos,
        curso: student.curso?.id || '',
      });
    } catch (error) {
      setError('Error al cargar los datos del estudiante');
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
    
    // Validar formulario
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      showError('Por favor, corrige los errores en el formulario');
      return;
    }
    
    setLoading(true);
    setError('');
    setValidationErrors({});

    try {
      if (isEdit) {
        await studentService.update(id, formData);
        showSuccess('Estudiante actualizado exitosamente');
      } else {
        await studentService.create(formData);
        showSuccess('Estudiante registrado exitosamente');
      }
      navigate('/estudiantes');
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Error al guardar el estudiante';
      setError(errorMessage);
      showError(errorMessage);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    
    // Validar cédula ecuatoriana
    if (!validateCedula(formData.cedula)) {
      errors.cedula = 'Cédula inválida';
    }
    
    // Validar campos requeridos
    if (!formData.nombres.trim()) {
      errors.nombres = 'Nombres son requeridos';
    }
    
    if (!formData.apellidos.trim()) {
      errors.apellidos = 'Apellidos son requeridos';
    }
    
    if (!formData.curso) {
      errors.curso = 'Curso es requerido';
    }
    
    return errors;
  };

  const validateCedula = (cedula) => {
    if (!cedula || cedula.length !== 10) return false;
    
    const digits = cedula.split('').map(Number);
    const province = parseInt(cedula.substring(0, 2));
    
    if (province < 1 || province > 24) return false;
    
    const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let sum = 0;
    
    for (let i = 0; i < 9; i++) {
      let result = digits[i] * coefficients[i];
      if (result > 9) result -= 9;
      sum += result;
    }
    
    const verifier = (10 - (sum % 10)) % 10;
    return verifier === digits[9];
  };


  const getInputClass = (fieldName) => {
    let baseClass = 'form-control';
    if (validationErrors[fieldName]) {
      baseClass += ' is-invalid';
    }
    return baseClass;
  };

  if (loading) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>{isEdit ? 'Editar Estudiante' : 'Nuevo Estudiante'}</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="cedula" className="form-label">Cédula *</label>
                    <input
                      type="text"
                      className={getInputClass('cedula')}
                      id="cedula"
                      name="cedula"
                      value={formData.cedula}
                      onChange={handleChange}
                      required
                      disabled={isEdit}
                      maxLength="10"
                      pattern="[0-9]{10}"
                    />
                    {validationErrors.cedula && (
                      <div className="invalid-feedback">{validationErrors.cedula}</div>
                    )}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="curso" className="form-label">Curso *</label>
                    <select
                      className={getInputClass('curso')}
                      id="curso"
                      name="curso"
                      value={formData.curso}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar curso</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.subnivel} - {course.nombre} "{course.paralelo}"
                        </option>
                      ))}
                    </select>
                    {validationErrors.curso && (
                      <div className="invalid-feedback">{validationErrors.curso}</div>
                    )}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="nombres" className="form-label">Nombres *</label>
                    <input
                      type="text"
                      className={getInputClass('nombres')}
                      id="nombres"
                      name="nombres"
                      value={formData.nombres}
                      onChange={handleChange}
                      required
                    />
                    {validationErrors.nombres && (
                      <div className="invalid-feedback">{validationErrors.nombres}</div>
                    )}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="apellidos" className="form-label">Apellidos *</label>
                    <input
                      type="text"
                      className={getInputClass('apellidos')}
                      id="apellidos"
                      name="apellidos"
                      value={formData.apellidos}
                      onChange={handleChange}
                      required
                    />
                    {validationErrors.apellidos && (
                      <div className="invalid-feedback">{validationErrors.apellidos}</div>
                    )}
                  </div>
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/estudiantes')}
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

export default StudentForm;