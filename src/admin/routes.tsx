import { RouteObject } from 'react-router-dom';
import { AdminLayout } from './components/layout/AdminLayout';
import { Dashboard } from './pages/Dashboard';
import { StudentsPage } from './pages/students/StudentsPage';
import { TeachersPage } from './pages/teachers/TeachersPage';
import { CoursesPage } from './pages/courses/CoursesPage';
import { RoomsPage } from './pages/rooms/RoomsPage';
import { CalendarPage } from './pages/calendar/CalendarPage';
import { StylesPage } from './pages/styles/StylesPage';
import { FinancePage } from './pages/finance/FinancePage';
import { SettingsPage } from './pages/settings/SettingsPage';

export const adminRoutes: RouteObject[] = [
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'students/*', element: <StudentsPage /> },
      { path: 'teachers/*', element: <TeachersPage /> },
      { path: 'courses/*', element: <CoursesPage /> },
      { path: 'rooms/*', element: <RoomsPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'styles/*', element: <StylesPage /> },
      { path: 'finance/*', element: <FinancePage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
];