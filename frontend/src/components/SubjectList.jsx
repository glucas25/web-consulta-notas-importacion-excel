import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subjectService } from '../services/api';

function SubjectList() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const response = await subjectService.getAll();
      setSubjects(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las asignaturas');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (subjectId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta asignatura?')) {
      try {
        await subjectService.delete(subjectId);
        loadSubjects();
      } catch (error) {
        alert('Error al eliminar la asignatura');
        console.error('Error:', error);
      }
    }
  };

  if (loading) return <div className="text-center">Cargando...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Asignaturas</h2>
        <Link to="/asignaturas/nueva" className="btn btn-primary">
          Nueva Asignatura
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Código</th>
              <th>Área</th>
              <th>Horas Semanales</th>
              <th>Docente Asignado</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id}>
                <td>{subject.nombre}</td>
                <td>
                  <span className="badge bg-secondary">
                    {subject.codigo || 'Sin código'}
                  </span>
                </td>
                <td>{subject.area || 'No especificada'}</td>
                <td>
                  <span className="badge bg-info">
                    {subject.horas_semanales || 0}h
                  </span>
                </td>
                <td>{subject.docente_nombre || 'Sin asignar'}</td>
                <td>
                  <span className={`badge ${subject.activo ? 'bg-success' : 'bg-warning'}`}>
                    {subject.activo ? 'Activa' : 'Inactiva'}
                  </span>
                </td>
                <td>
                  <Link
                    to={`/asignaturas/${subject.id}`}
                    className="btn btn-sm btn-outline-primary me-2"
                  >
                    Ver
                  </Link>
                  <Link
                    to={`/asignaturas/${subject.id}/editar`}
                    className="btn btn-sm btn-outline-warning me-2"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(subject.id)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {subjects.length === 0 && (
        <div className="text-center py-4">
          <p>No hay asignaturas registradas.</p>
          <Link to="/asignaturas/nueva" className="btn btn-primary">
            Crear Primera Asignatura
          </Link>
        </div>
      )}
    </div>
  );
}

export default SubjectList;