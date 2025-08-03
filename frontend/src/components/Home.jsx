import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { studentService, courseService, teacherService, gradeService } from '../services/api';
import { useConfig } from '../contexts/ConfigContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Home() {
  const { config } = useConfig();
  const [stats, setStats] = useState({
    estudiantes: 0,
    cursos: 0,
    docentes: 0,
    calificaciones: 0,
  });
  const [chartData, setChartData] = useState({
    gradesBySubject: null,
    studentsByCourse: null,
    gradeDistribution: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [studentsRes, coursesRes, teachersRes, gradesRes] = await Promise.all([
        studentService.getAll(),
        courseService.getAll(),
        teacherService.getAll(),
        gradeService.getAll(),
      ]);

      const students = studentsRes.data;
      const courses = coursesRes.data;
      const teachers = teachersRes.data;
      const grades = gradesRes.data;

      setStats({
        estudiantes: students.length,
        cursos: courses.length,
        docentes: teachers.length,
        calificaciones: grades.length,
      });

      // Preparar datos para gráficos
      prepareChartData(students, courses, grades);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const prepareChartData = (students, courses, grades) => {
    // Gráfico de estudiantes por curso
    const studentsByCourse = courses.map(course => {
      const count = students.filter(student => student.curso === course.id).length;
      return { course: `${course.nivel}${course.paralelo}`, count };
    });

    // Distribución de calificaciones
    const gradeRanges = {
      'Excelente (9-10)': 0,
      'Muy Bueno (8-8.9)': 0,
      'Bueno (7-7.9)': 0,
      'Regular (5-6.9)': 0,
      'Insuficiente (0-4.9)': 0,
    };

    grades.forEach(grade => {
      const score = parseFloat(grade.calificacion);
      if (score >= 9) gradeRanges['Excelente (9-10)']++;
      else if (score >= 8) gradeRanges['Muy Bueno (8-8.9)']++;
      else if (score >= 7) gradeRanges['Bueno (7-7.9)']++;
      else if (score >= 5) gradeRanges['Regular (5-6.9)']++;
      else gradeRanges['Insuficiente (0-4.9)']++;
    });

    // Calificaciones por asignatura (promedio)
    const gradesBySubject = {};
    grades.forEach(grade => {
      const subject = grade.asignatura_nombre || 'Sin asignatura';
      if (!gradesBySubject[subject]) {
        gradesBySubject[subject] = { total: 0, count: 0 };
      }
      gradesBySubject[subject].total += parseFloat(grade.calificacion);
      gradesBySubject[subject].count += 1;
    });

    const subjectAverages = Object.entries(gradesBySubject).map(([subject, data]) => ({
      subject,
      average: (data.total / data.count).toFixed(2)
    })).slice(0, 6); // Mostrar solo las primeras 6

    setChartData({
      studentsByCourse: {
        labels: studentsByCourse.map(item => item.course),
        datasets: [{
          label: 'Estudiantes',
          data: studentsByCourse.map(item => item.count),
          backgroundColor: 'rgba(54, 162, 235, 0.8)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1,
        }]
      },
      gradeDistribution: {
        labels: Object.keys(gradeRanges),
        datasets: [{
          data: Object.values(gradeRanges),
          backgroundColor: [
            '#28a745',
            '#17a2b8',
            '#ffc107',
            '#fd7e14',
            '#dc3545',
          ],
          borderWidth: 2,
        }]
      },
      gradesBySubject: {
        labels: subjectAverages.map(item => item.subject),
        datasets: [{
          label: 'Promedio',
          data: subjectAverages.map(item => parseFloat(item.average)),
          backgroundColor: 'rgba(75, 192, 192, 0.8)',
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
        }]
      }
    });
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 text-muted">Cargando estadísticas del sistema...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4 fade-in">
      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="card bg-gradient text-white" style={{ background: 'linear-gradient(135deg, #007bff, #0056b3)' }}>
            <div className="card-body p-5">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h1 className="display-4 fw-bold mb-3">
                    <i className="fas fa-graduation-cap me-3"></i>
                    {config.nombre_institucion}
                  </h1>
                  <p className="lead mb-3">
                    Sistema de Gestión Académica - Período {config.periodo_lectivo_actual}
                  </p>
                  <p className="mb-4">
                    Administra estudiantes, cursos, docentes y calificaciones de manera eficiente y moderna.
                  </p>
                  <div className="d-flex gap-3">
                    <Link to="/estudiantes/nuevo" className="btn btn-light btn-lg">
                      <i className="fas fa-user-plus me-2"></i>
                      Registrar Estudiante
                    </Link>
                    <Link to="/configuracion" className="btn btn-outline-light btn-lg">
                      <i className="fas fa-cog me-2"></i>
                      Configuración
                    </Link>
                  </div>
                </div>
                <div className="col-md-4 text-center">
                  <i className="fas fa-school" style={{ fontSize: '8rem', opacity: 0.3 }}></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards de estadísticas */}
      <div className="row mb-5">
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card h-100 border-0 shadow-sm hover-card">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div className="rounded-circle bg-primary bg-opacity-10 d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-user-graduate text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
              </div>
              <h3 className="h2 fw-bold mb-2">{stats.estudiantes}</h3>
              <h6 className="text-muted mb-3">Estudiantes Registrados</h6>
              <Link to="/estudiantes" className="btn btn-outline-primary btn-sm">
                Ver todos <i className="fas fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card h-100 border-0 shadow-sm hover-card">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div className="rounded-circle bg-success bg-opacity-10 d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-chalkboard text-success" style={{ fontSize: '2rem' }}></i>
                </div>
              </div>
              <h3 className="h2 fw-bold mb-2">{stats.cursos}</h3>
              <h6 className="text-muted mb-3">Cursos Activos</h6>
              <Link to="/cursos" className="btn btn-outline-success btn-sm">
                Ver todos <i className="fas fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card h-100 border-0 shadow-sm hover-card">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div className="rounded-circle bg-warning bg-opacity-10 d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-chalkboard-teacher text-warning" style={{ fontSize: '2rem' }}></i>
                </div>
              </div>
              <h3 className="h2 fw-bold mb-2">{stats.docentes}</h3>
              <h6 className="text-muted mb-3">Docentes Activos</h6>
              <Link to="/docentes" className="btn btn-outline-warning btn-sm">
                Ver todos <i className="fas fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card h-100 border-0 shadow-sm hover-card">
            <div className="card-body text-center p-4">
              <div className="mb-3">
                <div className="rounded-circle bg-info bg-opacity-10 d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <i className="fas fa-chart-line text-info" style={{ fontSize: '2rem' }}></i>
                </div>
              </div>
              <h3 className="h2 fw-bold mb-2">{stats.calificaciones}</h3>
              <h6 className="text-muted mb-3">Calificaciones Registradas</h6>
              <Link to="/calificaciones" className="btn btn-outline-info btn-sm">
                Ver todas <i className="fas fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="row mb-4">
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5><i className="fas fa-chart-bar me-2"></i>Estudiantes por Curso</h5>
            </div>
            <div className="card-body">
              {chartData.studentsByCourse ? (
                <Bar
                  data={chartData.studentsByCourse}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { display: false },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                      }
                    }
                  }}
                />
              ) : (
                <div className="text-center p-4">Cargando datos...</div>
              )}
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5><i className="fas fa-chart-pie me-2"></i>Distribución de Calificaciones</h5>
            </div>
            <div className="card-body">
              {chartData.gradeDistribution ? (
                <div style={{ maxHeight: '300px' }}>
                  <Doughnut
                    data={chartData.gradeDistribution}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          position: 'bottom',
                        },
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="text-center p-4">Cargando datos...</div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5><i className="fas fa-chart-line me-2"></i>Promedios por Asignatura</h5>
            </div>
            <div className="card-body">
              {chartData.gradesBySubject ? (
                <Bar
                  data={chartData.gradesBySubject}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { display: false },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 10,
                        ticks: { stepSize: 1 }
                      }
                    }
                  }}
                />
              ) : (
                <div className="text-center p-4">Cargando datos...</div>
              )}
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-header">
              <h5>Acciones Rápidas</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/estudiantes/nuevo" className="btn btn-outline-primary">
                  <i className="fas fa-user-plus me-2"></i>
                  Registrar Estudiante
                </Link>
                <Link to="/cursos/nuevo" className="btn btn-outline-success">
                  <i className="fas fa-plus-circle me-2"></i>
                  Crear Curso
                </Link>
                <Link to="/docentes/nuevo" className="btn btn-outline-warning">
                  <i className="fas fa-user-tie me-2"></i>
                  Registrar Docente
                </Link>
                <Link to="/calificaciones/nueva" className="btn btn-outline-info">
                  <i className="fas fa-edit me-2"></i>
                  Registrar Calificación
                </Link>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h5>Información del Sistema</h5>
            </div>
            <div className="card-body">
              <p className="card-text">
                Sistema desarrollado con Django REST Framework y React.
              </p>
              <p className="card-text">
                <small className="text-muted">Versión 2.0.0</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;