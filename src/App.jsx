import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/routing/ProtectedRoute';
import Toast from './components/feedback/Toast';

// Shared Views
import Login from './views/shared/Login';
import Register from './views/shared/Register'; // ✅ NUEVO
import Profile from './views/shared/Profile';

// Admin Views
import AdminDashboard from './views/admin/AdminDashboard';
import DoctorManagement from './views/admin/DoctorManagement';
import AgentManagement from './views/admin/AgentManagement';
import SpecialtyManagement from './views/admin/SpecialtyManagement';

// Agent Views
import AgentDashboard from './views/agent/AgentDashboard';
import PatientManagement from './views/agent/PatientManagement';
import AppointmentManagement from './views/agent/AppointmentManagement';
import CalendarView from './views/agent/CalendarView';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toast />
        <Routes>
          {/* ==================== PUBLIC ROUTES ==================== */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> {/* ✅ NUEVO */}

          {/* ==================== RUTAS ADMIN (PROTECTED) ==================== */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute role="admin">
                <DashboardLayout role="admin" />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="doctors" element={<DoctorManagement />} />
            <Route path="agents" element={<AgentManagement />} />
            <Route path="specialties" element={<SpecialtyManagement />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* ==================== RUTAS AGENT (PROTECTED) ==================== */}
          <Route
            path="/agent/*"
            element={
              <ProtectedRoute role="agent">
                <DashboardLayout role="agent" />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AgentDashboard />} />
            <Route path="patients" element={<PatientManagement />} />
            <Route path="appointments" element={<AppointmentManagement />} />
            <Route path="calendar" element={<CalendarView />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* ==================== REDIRECT POR DEFECTO ==================== */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;