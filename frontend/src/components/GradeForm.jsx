import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { gradeService, studentService, subjectService, teacherService } from '../services/api';

function GradeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    estudiante: '',
    asignatura: '',
    docente: '',
    calificacion: '',
    fecha_calificacion: new Date().toISOString().split('T')[0],
    periodo: '',
    tipo_evaluacion: '',
    observaciones: '',
  });

  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tiposEvaluacion = [
    'Examen',
    'Prueba',
    'Tarea',
    'Proyecto',
    'Participación',
    'Laboratorio',
    'Exposición',
    'Ensayo',
    'Trabajo en Clase',
    'Evaluación Continua',
  ];

  const periodos = [
    'Primer Parcial',
    'Segundo Parcial',
    'Tercer Parcial',
    'Examen Final',
    'Supletorio',
    'Remedial',
    'Gracia',
  ];

  useEffect(() => {
    loadInitialData();
    if (isEdit) {
      loadGrade();
    }
  }, [id, isEdit]);

  const loadInitialData = async () => {
    try {
      const [studentsRes, subjectsRes, teachersRes] = await Promise.all([
        studentService.getAll(),
        subjectService.getAll(),
        teacherService.getAll(),
      ]);
      setStudents(studentsRes.data);
      setSubjects(subjectsRes.data);
      setTeachers(teachersRes.data);
    } catch (error) {
      console.error('Error loading initial data:', error);
    }
  };

  const loadGrade = async () => {
    try {
      setLoading(true);
      const response = await gradeService.getById(id);
      const grade = response.data;
      setFormData({
        estudiante: grade.estudiante,
        asignatura: grade.asignatura,
        docente: grade.docente,
        calificacion: grade.calificacion,
        fecha_calificacion: grade.fecha_calificacion,
        periodo: grade.periodo || '',
        tipo_evaluacion: grade.tipo_evaluacion || '',
        observaciones: grade.observaciones || '',
      });
    } catch (error) {
      setError('Error al cargar los datos de la calificación');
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
      const dataToSend = {
        ...formData,
        calificacion: parseFloat(formData.calificacion),
      };

      if (isEdit) {
        await gradeService.update(id, dataToSend);
      } else {
        await gradeService.create(dataToSend);
      }
      navigate('/calificaciones');
    } catch (error) {
      setError('Error al guardar la calificación');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade) => {
    if (grade >= 7) return 'text-success';
    if (grade >= 5) return 'text-warning';
    return 'text-danger';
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
              <h3>{isEdit ? 'Editar Calificación' : 'Nueva Calificación'}</h3>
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
                    <label htmlFor="estudiante" className="form-label">Estudiante *</label>
                    <select
                      className="form-select"
                      id="estudiante"
                      name="estudiante"
                      value={formData.estudiante}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar estudiante</option>
                      {students.map((student) => (
                        <option key={student.id_std} value={student.id_std}>
                          {student.nombre} {student.apellido} - {student.id_std}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="asignatura" className="form-label">Asignatura *</label>
                    <select
                      className="form-select"
                      id="asignatura"
                      name="asignatura"
                      value={formData.asignatura}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar asignatura</option>
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.nombre} - {subject.area}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="docente" className="form-label">Docente *</label>
                    <select
                      className="form-select"
                      id="docente"
                      name="docente"
                      value={formData.docente}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar docente</option>
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.nombre} {teacher.apellido} - {teacher.especialidad}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="calificacion" className="form-label">Calificación *</label>
                    <div className="input-group">
                      <input
                        type="number"
                        className="form-control"
                        id="calificacion"
                        name="calificacion"
                        value={formData.calificacion}
                        onChange={handleChange}
                        required
                        min="0"
                        max="10"
                        step="0.1"
                        placeholder="0.0"
                      />
                      <span className="input-group-text">/10</span>
                    </div>
                    {formData.calificacion && (
                      <div className={`mt-1 ${getGradeColor(parseFloat(formData.calificacion))}`}>
                        <small>
                          {parseFloat(formData.calificacion) >= 7 ? 'Aprobado' : 
                           parseFloat(formData.calificacion) >= 5 ? 'En riesgo' : 'Reprobado'}
                        </small>
                      </div>
                    )}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label htmlFor="fecha_calificacion" className="form-label">Fecha de Evaluación *</label>
                    <input
                      type="date"
                      className="form-control"
                      id="fecha_calificacion"
                      name="fecha_calificacion"
                      value={formData.fecha_calificacion}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="periodo" className="form-label">Período</label>
                    <select
                      className="form-select"
                      id="periodo"
                      name="periodo"
                      value={formData.periodo}
                      onChange={handleChange}
                    >
                      <option value="">Seleccionar período</option>
                      {periodos.map((periodo) => (
                        <option key={periodo} value={periodo}>
                          {periodo}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="tipo_evaluacion" className="form-label">Tipo de Evaluación</label>
                    <select
                      className="form-select"
                      id="tipo_evaluacion"
                      name="tipo_evaluacion"
                      value={formData.tipo_evaluacion}
                      onChange={handleChange}
                    >
                      <option value="">Seleccionar tipo</option>
                      {tiposEvaluacion.map((tipo) => (
                        <option key={tipo} value={tipo}>
                          {tipo}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="observaciones" className="form-label">Observaciones</label>
                  <textarea
                    className="form-control"
                    id="observaciones"
                    name="observaciones"
                    value={formData.observaciones}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Observaciones adicionales sobre la evaluación..."
                  ></textarea>
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/calificaciones')}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Registrar')}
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

export default GradeForm;