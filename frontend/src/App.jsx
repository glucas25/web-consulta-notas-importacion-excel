import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import GradesList from './components/GradesList';
import GradeForm from './components/GradeForm';
import CourseList from './components/CourseList';
import CourseForm from './components/CourseForm';
import SubjectList from './components/SubjectList';
import SubjectForm from './components/SubjectForm';
import TeacherList from './components/TeacherList';
import TeacherForm from './components/TeacherForm';
import ConfiguracionForm from './components/ConfiguracionForm';
import CargaMasivaCalificaciones from './components/CargaMasivaCalificaciones';
import { NotificationProvider } from './components/NotificationSystem';
import { ConfigProvider } from './contexts/ConfigContext';
import './App.css';

function App() {
  return (
    <ConfigProvider>
      <NotificationProvider>
        <Router>
          <div className="App">
            <Navbar />
            <main className="main-content">
            <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Estudiantes */}
          <Route path="/estudiantes" element={<StudentList />} />
          <Route path="/estudiantes/nuevo" element={<StudentForm />} />
          <Route path="/estudiantes/:id/editar" element={<StudentForm />} />
          <Route path="/estudiantes/:studentId/calificaciones" element={<GradesList />} />
          
          {/* Cursos */}
          <Route path="/cursos" element={<CourseList />} />
          <Route path="/cursos/nuevo" element={<CourseForm />} />
          <Route path="/cursos/:id/editar" element={<CourseForm />} />
          
          {/* Asignaturas */}
          <Route path="/asignaturas" element={<SubjectList />} />
          <Route path="/asignaturas/nueva" element={<SubjectForm />} />
          <Route path="/asignaturas/:id/editar" element={<SubjectForm />} />
          
          {/* Docentes */}
          <Route path="/docentes" element={<TeacherList />} />
          <Route path="/docentes/nuevo" element={<TeacherForm />} />
          <Route path="/docentes/:id/editar" element={<TeacherForm />} />
          
          {/* Calificaciones */}
          <Route path="/calificaciones" element={<GradesList />} />
          <Route path="/calificaciones/nueva" element={<GradeForm />} />
          <Route path="/calificaciones/:id/editar" element={<GradeForm />} />
          <Route path="/calificaciones/carga-masiva" element={<CargaMasivaCalificaciones />} />
          
          {/* Configuración */}
          <Route path="/configuracion" element={<ConfiguracionForm />} />
            </Routes>
            </main>
          </div>
        </Router>
      </NotificationProvider>
    </ConfigProvider>
  );
}

export default App;