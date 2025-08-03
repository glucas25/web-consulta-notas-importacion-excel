import { Link, useLocation } from 'react-router-dom';
import { useConfig } from '../contexts/ConfigContext';

function Navbar() {
  const { config } = useConfig();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || 
           (path !== '/' && location.pathname.startsWith(path));
  };

  return (
    <>
      {/* Header superior con información de la institución */}
      <div className="header-institucion bg-primary text-white py-2 w-100">
        <div className="container-fluid px-3">
          <div className="row align-items-center w-100 mx-0">
            <div className="col-md-8">
              <div className="d-flex align-items-center">
                <i className="fas fa-graduation-cap me-3 fs-4"></i>
                <div>
                  <h6 className="mb-0 fw-bold">{config.nombre_institucion}</h6>
                  <small className="opacity-75">Período Lectivo: {config.periodo_lectivo_actual}</small>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-end">
              <small className="opacity-75">
                <i className="fas fa-calendar-alt me-1"></i>
                {new Date().toLocaleDateString('es-ES', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow w-100">
        <div className="container-fluid px-3">
          <Link className="navbar-brand fw-bold" to="/">
            <i className="fas fa-home me-2"></i>
            Sistema de Gestión
          </Link>
          
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/') ? 'active' : ''}`} 
                  to="/"
                >
                  <i className="fas fa-tachometer-alt me-1"></i>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/estudiantes') ? 'active' : ''}`} 
                  to="/estudiantes"
                >
                  <i className="fas fa-user-graduate me-1"></i>
                  Estudiantes
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/cursos') ? 'active' : ''}`} 
                  to="/cursos"
                >
                  <i className="fas fa-chalkboard me-1"></i>
                  Cursos
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/asignaturas') ? 'active' : ''}`} 
                  to="/asignaturas"
                >
                  <i className="fas fa-book me-1"></i>
                  Asignaturas
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActive('/docentes') ? 'active' : ''}`} 
                  to="/docentes"
                >
                  <i className="fas fa-chalkboard-teacher me-1"></i>
                  Docentes
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a 
                  className={`nav-link dropdown-toggle ${isActive('/calificaciones') ? 'active' : ''}`}
                  href="#" 
                  id="calificacionesDropdown" 
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <i className="fas fa-chart-line me-1"></i>
                  Calificaciones
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/calificaciones">
                      <i className="fas fa-list me-2"></i>
                      Ver Calificaciones
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/calificaciones/nueva">
                      <i className="fas fa-plus me-2"></i>
                      Nueva Calificación
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <Link className="dropdown-item" to="/calificaciones/carga-masiva">
                      <i className="fas fa-file-excel me-2"></i>
                      Carga Masiva
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
            
            <ul className="navbar-nav">
              <li className="nav-item dropdown">
                <a 
                  className="nav-link dropdown-toggle" 
                  href="#" 
                  id="navbarDropdown" 
                  role="button" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                >
                  <i className="fas fa-cog me-1"></i>
                  Configuración
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <Link className="dropdown-item" to="/configuracion">
                      <i className="fas fa-school me-2"></i>
                      Institución
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <a className="dropdown-item" href="#">
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Cerrar Sesión
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;