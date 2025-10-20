import { StrictMode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LandingPage } from '@/pages/landing/LandingPage';
import { LoginPage } from '@/auth/pages/LoginPage';
import { AdminPanel } from '@/admin/AdminPanel';
import { SuperAdminPanel } from '@/superadmin/SuperAdminPanel';
import { PrivateRoute } from '@/auth/components/PrivateRoute';
import { ToastContainer } from '@/shared/components/ui/Toast/ToastContainer';
import { useAuthStore } from '@/auth/stores/useAuthStore';

export default function App() {
  const { user } = useAuthStore();

  const getDefaultRoute = () => {
    if (!user) return '/';
    if (user.role === 'superadmin') return '/superadmin';
    if (user.role === 'admin') return '/admin';
    return '/';
  };

  return (
    <StrictMode>
      <HelmetProvider>
        <Router>
          <Routes>
            {/* Landing y Login */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Panel de Admin */}
            <Route 
              path="/admin/*" 
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminPanel />
                </PrivateRoute>
              } 
            />

            {/* Panel de Superadmin */}
            <Route 
              path="/superadmin/*" 
              element={
                <PrivateRoute allowedRoles={['superadmin']}>
                  <SuperAdminPanel />
                </PrivateRoute>
              } 
            />

            {/* Ruta 404 */}
            <Route path="*" element={<Navigate to={getDefaultRoute()} replace />} />
          </Routes>
          <ToastContainer />
        </Router>
      </HelmetProvider>
    </StrictMode>
  );
}