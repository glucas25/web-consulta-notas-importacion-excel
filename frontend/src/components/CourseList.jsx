import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { courseService } from '../services/api';

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const response = await courseService.getAll();
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los cursos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (courseId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      try {
        await courseService.delete(courseId);
        loadCourses();
      } catch (error) {
        alert('Error al eliminar el curso');
        console.error('Error:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 text-muted">Cargando cursos...</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          <div>{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-chalkboard me-2"></i>
          Lista de Cursos
        </h2>
        <Link to="/cursos/nuevo" className="btn btn-primary">
          <i className="fas fa-plus me-2"></i>
          Nuevo Curso
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th style={{ width: '20%' }}>Nombre</th>
              <th style={{ width: '20%' }}>Subnivel</th>
              <th style={{ width: '10%' }}>Paralelo</th>
              <th style={{ width: '15%' }}>Estudiantes</th>
              <th style={{ width: '35%' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {courses.length > 0 ? (
              courses.map((course) => (
                <tr key={course.id}>
                  <td className="fw-semibold">{course.nombre}</td>
                  <td>
                    <span className="badge bg-secondary">
                      {course.subnivel}
                    </span>
                  </td>
                  <td className="text-center">
                    <span className="badge bg-info">
                      "{course.paralelo}"
                    </span>
                  </td>
                  <td className="text-center">
                    <span className="badge bg-primary fs-6">
                      <i className="fas fa-users me-1"></i>
                      {course.total_estudiantes || 0}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <Link
                        to={`/cursos/${course.id}`}
                        className="btn btn-sm btn-outline-primary"
                        title="Ver detalles"
                      >
                        <i className="fas fa-eye"></i>
                      </Link>
                      <Link
                        to={`/cursos/${course.id}/editar`}
                        className="btn btn-sm btn-outline-warning"
                        title="Editar"
                      >
                        <i className="fas fa-edit"></i>
                      </Link>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="btn btn-sm btn-outline-danger"
                        title="Eliminar"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  <div>
                    <i className="fas fa-chalkboard fa-2x text-muted mb-3"></i>
                    <p className="text-muted">No hay cursos registrados.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {courses.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-chalkboard fa-3x text-muted mb-3"></i>
          <p className="text-muted mb-4">No hay cursos registrados en el sistema.</p>
          <Link to="/cursos/nuevo" className="btn btn-primary btn-lg">
            <i className="fas fa-plus me-2"></i>
            Crear Primer Curso
          </Link>
        </div>
      )}
    </div>
  );
}

export default CourseList;