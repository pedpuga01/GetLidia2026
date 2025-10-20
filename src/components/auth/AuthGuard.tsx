import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Role } from '@/types/auth';

type AuthGuardProps = {
  children: React.ReactNode;
  allowedRoles?: Role[];
};

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && (!user?.role || !allowedRoles.includes(user.role))) {
    // Redirect based on role
    if (user?.role === 'superadmin') {
      return <Navigate to="/superadmin" replace />;
    }
    if (user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    if (user?.role === 'professor') {
      return <Navigate to="/professor" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}