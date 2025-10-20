import { Routes, Route, Navigate } from 'react-router-dom';
import { SuperAdminLayout } from './components/layout/SuperAdminLayout';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { AcademiesPage } from './pages/academies/AcademiesPage';
import { UsersPage } from './pages/users/UsersPage';
import { PricingPage } from './pages/pricing/PricingPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { SettingsPage } from './pages/settings/SettingsPage';

export function SuperAdminPanel() {
  return (
    <Routes>
      <Route element={<SuperAdminLayout />}>
        <Route index element={<SuperAdminDashboard />} />
        <Route path="academies/*" element={<AcademiesPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/superadmin" replace />} />
    </Routes>
  );
}