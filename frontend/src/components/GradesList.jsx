import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gradeService, studentService } from '../services/api';
import SearchFilter from './SearchFilter';

function GradesList() {
  const { studentId } = useParams();
  const [grades, setGrades] = useState([]);
  const [filteredGrades, setFilteredGrades] = useState([]);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (studentId) {
      loadStudentGrades();
      loadStudent();
    } else {
      loadAllGrades();
    }
  }, [studentId]);

  const loadStudent = async () => {
    try {
      const response = await studentService.getById(studentId);
      setStudent(response.data);
    } catch (error) {
      console.error('Error loading student:', error);
    }
  };

  const loadStudentGrades = async () => {
    try {
      setLoading(true);
      const response = await gradeService.getByStudent(studentId);
      setGrades(response.data);
    } catch (err) {
      setError('Error al cargar las calificaciones del estudiante');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadAllGrades = async () => {
    try {
      setLoading(true);
      const response = await gradeService.getAll();
      setGrades(response.data);
      setFilteredGrades(response.data);
    } catch (err) {
      setError('Error al cargar las calificaciones');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredGrades(grades);
      return;
    }
    
    const filtered = grades.filter(grade => {
      const studentName = `${grade.estudiante?.apellidos || ''} ${grade.estudiante?.nombres || ''}`.toLowerCase();
      const cedula = grade.estudiante?.cedula || '';
      const asignatura = grade.asignatura?.nombre?.toLowerCase() || '';
      const docente = grade.docente?.nombre?.toLowerCase() || '';
      
      return studentName.includes(searchTerm.toLowerCase()) ||
             cedula.includes(searchTerm) ||
             asignatura.includes(searchTerm.toLowerCase()) ||
             docente.includes(searchTerm.toLowerCase());
    });
    
    setFilteredGrades(filtered);
  };

  const handleFilter = (filters) => {
    let filtered = grades;
    
    if (filters.estado) {
      filtered = filtered.filter(grade => grade.estado === filters.estado);
    }
    
    if (filters.asignatura) {
      filtered = filtered.filter(grade => grade.asignatura?.nombre === filters.asignatura);
    }
    
    setFilteredGrades(filtered);
  };

  const getGradeColor = (grade) => {
    if (grade >= 7) return 'text-success';
    if (grade >= 5) return 'text-warning';
    return 'text-danger';
  };

  const calculateAverage = () => {
    const gradesToUse = studentId ? grades : filteredGrades;
    if (gradesToUse.length === 0) return 0;
    const validGrades = gradesToUse.filter(grade => grade.promedio_final && !isNaN(parseFloat(grade.promedio_final)));
    if (validGrades.length === 0) return 0;
    const sum = validGrades.reduce((acc, grade) => acc + parseFloat(grade.promedio_final), 0);
    return (sum / validGrades.length).toFixed(2);
  };

  // Obtener valores únicos para filtros
  const getUniqueValues = (key) => {
    const values = grades.map(grade => {
      if (key === 'estado') return grade.estado;
      if (key === 'asignatura') return grade.asignatura?.nombre;
      return null;
    }).filter(Boolean);
    return [...new Set(values)].sort();
  };

  const filterOptions = [
    {
      key: 'estado',
      label: 'Estado',
      placeholder: 'Todos los estados',
      options: getUniqueValues('estado').map(estado => ({
        value: estado,
        label: estado
      }))
    },
    {
      key: 'asignatura',
      label: 'Asignatura',
      placeholder: 'Todas las asignaturas',
      options: getUniqueValues('asignatura').map(asignatura => ({
        value: asignatura,
        label: asignatura
      }))
    }
  ];

  if (loading) return <div className="text-center">Cargando...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>
            {studentId 
              ? `Calificaciones de ${student?.nombre} ${student?.apellido}`
              : 'Todas las Calificaciones'
            }
          </h2>
          {studentId && (
            <p className="text-muted">Cédula: {student?.id_std}</p>
          )}
        </div>
        <div>
          {studentId && (
            <Link to="/calificaciones" className="btn btn-outline-secondary me-2">
              Ver Todas
            </Link>
          )}
          <Link to="/calificaciones/nueva" className="btn btn-primary">
            Nueva Calificación
          </Link>
        </div>
      </div>

      {studentId && grades.length > 0 && (
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h5 className="card-title">Promedio General</h5>
                <h2 className={`card-text ${getGradeColor(calculateAverage())}`}>
                  {calculateAverage()}
                </h2>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h5 className="card-title">Total Materias</h5>
                <h2 className="card-text text-info">
                  {new Set((studentId ? grades : filteredGrades).map(g => g.asignatura?.nombre || 'Sin asignatura')).size}
                </h2>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body text-center">
                <h5 className="card-title">Total Calificaciones</h5>
                <h2 className="card-text text-primary">
                  {studentId ? grades.length : filteredGrades.length}
                </h2>
              </div>
            </div>
          </div>
        </div>
      )}

      {!studentId && (
        <SearchFilter
          onSearch={handleSearch}
          onFilter={handleFilter}
          searchPlaceholder="Buscar por estudiante, cédula, asignatura o docente..."
          filters={filterOptions}
        />
      )}

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              {!studentId && <th>Estudiante</th>}
              <th>Asignatura</th>
              <th>Docente</th>
              <th>Trim 1</th>
              <th>Trim 2</th>
              <th>Trim 3</th>
              <th>Promedio</th>
              <th>Supletorio</th>
              <th>Promedio Final</th>
              <th>Estado</th>
              <th>Período</th>
            </tr>
          </thead>
          <tbody>
            {(studentId ? grades : filteredGrades).map((grade) => (
              <tr key={grade.id}>
                {!studentId && (
                  <td>
                    <Link 
                      to={`/estudiantes/${grade.estudiante?.cedula}/calificaciones`}
                      className="text-decoration-none"
                    >
                      {grade.estudiante ? `${grade.estudiante.apellidos} ${grade.estudiante.nombres}` : 'Sin estudiante'}
                    </Link>
                  </td>
                )}
                <td>{grade.asignatura?.nombre || 'Sin asignatura'}</td>
                <td>{grade.docente?.nombre || 'Sin docente'}</td>
                <td className="text-center">
                  {grade.trimestre1 ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.trimestre1))}`}>
                      {parseFloat(grade.trimestre1).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.trimestre2 ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.trimestre2))}`}>
                      {parseFloat(grade.trimestre2).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.trimestre3 ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.trimestre3))}`}>
                      {parseFloat(grade.trimestre3).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.promedio ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.promedio))}`}>
                      {parseFloat(grade.promedio).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.supletorio ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.supletorio))}`}>
                      {parseFloat(grade.supletorio).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.promedio_final ? (
                    <span className={`fw-bold ${getGradeColor(parseFloat(grade.promedio_final))}`}>
                      {parseFloat(grade.promedio_final).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
                <td className="text-center">
                  {grade.estado && (
                    <span className={`badge ${
                      grade.estado === 'APROBADO' ? 'bg-success' :
                      grade.estado === 'SUPLETORIO' ? 'bg-warning' :
                      'bg-danger'
                    }`}>
                      {grade.estado}
                    </span>
                  )}
                </td>
                <td>{grade.periodo_lectivo?.nombre || 'Sin período'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {grades.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-chart-line fa-3x text-muted mb-3"></i>
          <p className="text-muted mb-4">No hay calificaciones registradas en el sistema.</p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/calificaciones/nueva" className="btn btn-primary">
              <i className="fas fa-plus me-2"></i>
              Registrar Primera Calificación
            </Link>
            <Link to="/calificaciones/carga-masiva" className="btn btn-success">
              <i className="fas fa-file-excel me-2"></i>
              Carga Masiva desde Excel
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default GradesList;