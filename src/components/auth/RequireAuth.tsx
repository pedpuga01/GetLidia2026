import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';

type RequireAuthProps = {
  children: React.ReactNode;
  allowedRoles?: string[];
};

export function RequireAuth({ children, allowedRoles }: RequireAuthProps) {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    // Redirigir al dashboard si no tiene los permisos necesarios
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}