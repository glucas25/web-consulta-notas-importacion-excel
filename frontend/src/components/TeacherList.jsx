import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { teacherService } from '../services/api';
import SearchFilter from './SearchFilter';

function TeacherList() {
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTeachers();
  }, []);

  useEffect(() => {
    setFilteredTeachers(teachers);
  }, [teachers]);

  const loadTeachers = async () => {
    try {
      setLoading(true);
      const response = await teacherService.getAll();
      setTeachers(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los docentes');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (teacherId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este docente?')) {
      try {
        await teacherService.delete(teacherId);
        loadTeachers();
      } catch (error) {
        alert('Error al eliminar el docente');
        console.error('Error:', error);
      }
    }
  };

  const handleSearch = (searchTerm) => {
    let filtered = teachers;
    
    if (searchTerm) {
      filtered = teachers.filter(teacher => 
        teacher.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.cedula.includes(searchTerm) ||
        (teacher.email && teacher.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (teacher.especialidad && teacher.especialidad.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredTeachers(filtered);
  };

  const handleFilter = (filters) => {
    let filtered = teachers;
    
    if (filters.especialidad) {
      filtered = filtered.filter(teacher => teacher.especialidad === filters.especialidad);
    }
    
    if (filters.estado) {
      const isActive = filters.estado === 'activo';
      filtered = filtered.filter(teacher => teacher.activo === isActive);
    }
    
    setFilteredTeachers(filtered);
  };

  const especialidades = [...new Set(teachers.map(t => t.especialidad).filter(Boolean))];
  
  const filterOptions = [
    {
      key: 'especialidad',
      label: 'Especialidad',
      placeholder: 'Todas las especialidades',
      options: especialidades.map(esp => ({
        value: esp,
        label: esp
      }))
    },
    {
      key: 'estado',
      label: 'Estado',
      placeholder: 'Todos los estados',
      options: [
        { value: 'activo', label: 'Activo' },
        { value: 'inactivo', label: 'Inactivo' }
      ]
    }
  ];

  if (loading) return <div className="text-center">Cargando...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Docentes</h2>
        <Link to="/docentes/nuevo" className="btn btn-primary">
          Nuevo Docente
        </Link>
      </div>

      <SearchFilter
        onSearch={handleSearch}
        onFilter={handleFilter}
        searchPlaceholder="Buscar por nombre, cédula, email o especialidad..."
        filters={filterOptions}
      />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="text-muted mb-0">
          Mostrando {filteredTeachers.length} de {teachers.length} docentes
        </p>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Cédula</th>
              <th>Nombre Completo</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Especialidad</th>
              <th>Título</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.cedula}</td>
                <td>{teacher.nombre} {teacher.apellido}</td>
                <td>{teacher.email || 'Sin email'}</td>
                <td>{teacher.telefono || 'Sin teléfono'}</td>
                <td>
                  <span className="badge bg-info">
                    {teacher.especialidad || 'Sin especialidad'}
                  </span>
                </td>
                <td>{teacher.titulo || 'Sin especificar'}</td>
                <td>
                  <span className={`badge ${teacher.activo ? 'bg-success' : 'bg-warning'}`}>
                    {teacher.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td>
                  <Link
                    to={`/docentes/${teacher.id}`}
                    className="btn btn-sm btn-outline-primary me-2"
                  >
                    Ver
                  </Link>
                  <Link
                    to={`/docentes/${teacher.id}/editar`}
                    className="btn btn-sm btn-outline-warning me-2"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(teacher.id)}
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

      {teachers.length === 0 && (
        <div className="text-center py-4">
          <p>No hay docentes registrados.</p>
          <Link to="/docentes/nuevo" className="btn btn-primary">
            Registrar Primer Docente
          </Link>
        </div>
      )}
      
      {teachers.length > 0 && filteredTeachers.length === 0 && (
        <div className="text-center py-4">
          <p>No se encontraron docentes que coincidan con los filtros aplicados.</p>
        </div>
      )}
    </div>
  );
}

export default TeacherList;