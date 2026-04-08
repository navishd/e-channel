import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Patient Pages
import Home from './pages/patient/Home';
import Login from './pages/patient/Login';
import Register from './pages/patient/Register';
import Doctors from './pages/patient/Doctors';
import DoctorDetails from './pages/patient/DoctorDetails';
import Dashboard from './pages/patient/Dashboard';
import Profile from './pages/patient/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import ManageAppointments from './pages/admin/ManageAppointments';
import ManagePatients from './pages/admin/ManagePatients';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <Toaster position="top-right" />
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorDetails />} />

          {/* Patient Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Admin Protected Routes */}
          <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/manage-doctors" element={<ProtectedRoute adminOnly={true}><ManageDoctors /></ProtectedRoute>} />
          <Route path="/admin/manage-appointments" element={<ProtectedRoute adminOnly={true}><ManageAppointments /></ProtectedRoute>} />
          <Route path="/admin/manage-patients" element={<ProtectedRoute adminOnly={true}><ManagePatients /></ProtectedRoute>} />

          {/* Catch All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
