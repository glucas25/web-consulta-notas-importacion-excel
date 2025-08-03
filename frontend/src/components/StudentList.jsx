import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { studentService, courseService } from '../services/api';
import SearchFilter from './SearchFilter';
import Pagination from './Pagination';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [paginatedData, setPaginatedData] = useState({
    currentItems: [],
    currentPage: 1,
    totalPages: 1
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [isFiltering, setIsFiltering] = useState(false);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const response = await studentService.getAll();
      setStudents(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los estudiantes');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCourses = async () => {
    try {
      const response = await courseService.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  const applyFilters = useCallback(() => {
    setIsFiltering(true);
    
    // Pequeño delay para mostrar el indicador de carga
    setTimeout(() => {
      let filtered = students;
      
      // Aplicar filtro de búsqueda
      if (searchTerm) {
        filtered = filtered.filter(student => 
          student.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.cedula.includes(searchTerm)
        );
      }
      
      // Aplicar filtros específicos
      if (activeFilters.subnivel) {
        filtered = filtered.filter(student => 
          student.curso && student.curso.subnivel === activeFilters.subnivel
        );
      }
      
      if (activeFilters.curso) {
        filtered = filtered.filter(student => 
          student.curso && student.curso.nombre === activeFilters.curso
        );
      }
      
      if (activeFilters.paralelo) {
        filtered = filtered.filter(student => 
          student.curso && student.curso.paralelo === activeFilters.paralelo
        );
      }
      
      setFilteredStudents(filtered);
      setIsFiltering(false);
    }, 100);
  }, [students, searchTerm, activeFilters]);

  const handleSearch = (searchTerm) => {
    setSearchTerm(searchTerm);
  };

  const handleFilter = (filters) => {
    // Si cambia el subnivel, limpiar curso y paralelo
    if (filters.subnivel !== activeFilters.subnivel) {
      const newFilters = { subnivel: filters.subnivel };
      setActiveFilters(newFilters);
    }
    // Si cambia el curso, limpiar paralelo
    else if (filters.curso !== activeFilters.curso) {
      const newFilters = { ...activeFilters, curso: filters.curso };
      delete newFilters.paralelo;
      setActiveFilters(newFilters);
    }
    // Si cambia solo el paralelo
    else {
      setActiveFilters(filters);
    }
  };

  useEffect(() => {
    loadStudents();
    loadCourses();
  }, []);

  useEffect(() => {
    setFilteredStudents(students);
  }, [students]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handlePageChange = (pageData) => {
    setPaginatedData(pageData);
  };

  // Obtener valores únicos para los filtros dependientes
  const getFilteredStudents = (filterBy = {}) => {
    return students.filter(student => {
      if (!student.curso) return false;
      
      if (filterBy.subnivel && student.curso.subnivel !== filterBy.subnivel) {
        return false;
      }
      
      if (filterBy.curso && student.curso.nombre !== filterBy.curso) {
        return false;
      }
      
      return true;
    });
  };

  const getUniqueValues = (key, filterBy = {}) => {
    const filteredStudents = getFilteredStudents(filterBy);
    const values = filteredStudents
      .filter(student => student.curso && student.curso[key])
      .map(student => student.curso[key]);
    return [...new Set(values)].sort();
  };

  const filterOptions = [
    {
      key: 'subnivel',
      label: 'Subnivel',
      placeholder: 'Todos los subniveles',
      options: getUniqueValues('subnivel').map(subnivel => ({
        value: subnivel,
        label: subnivel
      }))
    },
    {
      key: 'curso',
      label: 'Curso',
      placeholder: 'Todos los cursos',
      options: getUniqueValues('nombre', { subnivel: activeFilters.subnivel }).map(curso => ({
        value: curso,
        label: curso
      })),
      disabled: !activeFilters.subnivel
    },
    {
      key: 'paralelo',
      label: 'Paralelo',
      placeholder: 'Todos los paralelos',
      options: getUniqueValues('paralelo', { 
        subnivel: activeFilters.subnivel, 
        curso: activeFilters.curso 
      }).map(paralelo => ({
        value: paralelo,
        label: paralelo
      })),
      disabled: !activeFilters.curso
    }
  ];

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 text-muted">Cargando estudiantes...</p>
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
        <h2>Lista de Estudiantes</h2>
        <Link to="/estudiantes/nuevo" className="btn btn-primary">
          Nuevo Estudiante
        </Link>
      </div>

      <SearchFilter
        onSearch={handleSearch}
        onFilter={handleFilter}
        searchPlaceholder="Buscar por nombres, apellidos o cédula..."
        filters={filterOptions}
      />

      {/* Información de resultados */}
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="d-flex align-items-center">
            <span className="badge bg-primary me-2">
              {filteredStudents.length}
            </span>
            <span className="text-muted">
              {filteredStudents.length === 1 ? 'estudiante encontrado' : 'estudiantes encontrados'}
              {students.length !== filteredStudents.length && (
                <span> de {students.length} total</span>
              )}
            </span>
          </div>
        </div>
        <div className="col-md-6 text-end">
          {(searchTerm || Object.keys(activeFilters).length > 0) && (
            <small className="text-muted">
              <i className="fas fa-filter me-1"></i>
              Filtros activos
            </small>
          )}
        </div>
      </div>


      <div className="table-responsive position-relative">
        {isFiltering && (
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
               style={{ backgroundColor: 'rgba(255,255,255,0.8)', zIndex: 10 }}>
            <div className="text-center">
              <div className="spinner-border spinner-border-sm text-primary" role="status">
                <span className="visually-hidden">Filtrando...</span>
              </div>
              <p className="mt-2 mb-0 text-muted small">Aplicando filtros...</p>
            </div>
          </div>
        )}
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th style={{ width: '15%' }}>Cédula</th>
              <th style={{ width: '25%' }}>Nombres</th>
              <th style={{ width: '25%' }}>Apellidos</th>
              <th style={{ width: '20%' }}>Curso</th>
              <th style={{ width: '15%' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.currentItems.length > 0 ? (
              paginatedData.currentItems.map((student) => (
                <tr key={student.cedula}>
                  <td>{student.cedula}</td>
                  <td>{student.nombres}</td>
                  <td>{student.apellidos}</td>
                  <td>
                    {student.curso ? (
                      <span className="badge bg-secondary">
                        {student.curso.subnivel} - {student.curso.nombre} "{student.curso.paralelo}"
                      </span>
                    ) : (
                      <span className="badge bg-warning text-dark">No asignado</span>
                    )}
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <Link
                        to={`/estudiantes/${student.cedula}`}
                        className="btn btn-sm btn-outline-primary"
                        title="Ver detalles"
                      >
                        <i className="fas fa-eye"></i>
                      </Link>
                      <Link
                        to={`/estudiantes/${student.cedula}/editar`}
                        className="btn btn-sm btn-outline-warning"
                        title="Editar"
                      >
                        <i className="fas fa-edit"></i>
                      </Link>
                      <Link
                        to={`/estudiantes/${student.cedula}/calificaciones`}
                        className="btn btn-sm btn-outline-info"
                        title="Ver notas"
                      >
                        <i className="fas fa-graduation-cap"></i>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  {students.length === 0 ? (
                    <div>
                      <i className="fas fa-users fa-2x text-muted mb-3"></i>
                      <p className="text-muted">No hay estudiantes registrados.</p>
                    </div>
                  ) : (
                    <div>
                      <i className="fas fa-search fa-2x text-muted mb-3"></i>
                      <p className="text-muted">No se encontraron estudiantes que coincidan con los filtros aplicados.</p>
                      <small className="text-muted">Intenta ajustar o limpiar los filtros.</small>
                    </div>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Pagination 
        items={filteredStudents}
        itemsPerPage={10}
        onPageChange={handlePageChange}
        className="mt-4"
      />

    </div>
  );
}

export default StudentList;