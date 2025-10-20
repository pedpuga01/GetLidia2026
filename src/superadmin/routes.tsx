import { RouteObject } from 'react-router-dom';
import { SuperAdminLayout } from './components/layout/SuperAdminLayout';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { AcademiesPage } from './pages/academies/AcademiesPage';
import { UsersPage } from './pages/users/UsersPage';
import { PricingPage } from './pages/pricing/PricingPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { SettingsPage } from './pages/settings/SettingsPage';

export const superadminRoutes: RouteObject[] = [
  {
    path: '/superadmin',
    element: <SuperAdminLayout />,
    children: [
      { index: true, element: <SuperAdminDashboard /> },
      { path: 'academies/*', element: <AcademiesPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
];