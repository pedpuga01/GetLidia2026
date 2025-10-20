import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/auth/stores/useAuthStore';

type PrivateRouteProps = {
  children: React.ReactNode;
  allowedRoles?: string[];
};

export function PrivateRoute({ children, allowedRoles }: PrivateRouteProps) {
  const { user, isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && (!user?.role || !allowedRoles.includes(user.role))) {
    // Redirigir según el rol del usuario
    if (user?.role === 'superadmin') {
      return <Navigate to="/superadmin" replace />;
    }
    if (user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}