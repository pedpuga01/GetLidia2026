import { Routes, Route, Navigate } from 'react-router-dom';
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

export function AdminPanel() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="students/*" element={<StudentsPage />} />
        <Route path="teachers/*" element={<TeachersPage />} />
        <Route path="courses/*" element={<CoursesPage />} />
        <Route path="rooms/*" element={<RoomsPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="styles/*" element={<StylesPage />} />
        <Route path="finance/*" element={<FinancePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}