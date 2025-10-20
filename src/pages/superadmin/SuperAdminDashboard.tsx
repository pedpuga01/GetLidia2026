import React from 'react';
import { useAcademyStore } from '@/stores/useAcademyStore';
import { AcademyStats } from '@/components/superadmin/AcademyStats';
import { AcademyList } from '@/components/superadmin/AcademyList';

export function SuperAdminDashboard() {
  const { academies, isLoading } = useAcademyStore();

  if (isLoading) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Panel de Superadmin</h1>
      <AcademyStats academies={academies} />
      <AcademyList academies={academies} />
    </div>
  );
}