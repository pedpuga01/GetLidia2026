import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { PaymentsPage } from './payments/PaymentsPage';
import { ExpensesPage } from './expenses/ExpensesPage';
import { ProjectionsPage } from './projections/ProjectionsPage';
import { ReportsPage } from './reports/ReportsPage';
import { OtherIncomePage } from './income/OtherIncomePage';

export function FinancePage() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route index element={<Navigate to="payments" replace />} />
      <Route path="payments/*" element={<PaymentsPage />} />
      <Route path="expenses" element={<ExpensesPage />} />
      <Route path="projections" element={<ProjectionsPage />} />
      <Route path="reports" element={<ReportsPage />} />
      <Route path="other-income" element={<OtherIncomePage />} />
    </Routes>
  );
}