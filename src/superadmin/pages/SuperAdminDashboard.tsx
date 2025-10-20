import React from 'react';
import { useAcademyStore } from '@/superadmin/stores/useAcademyStore';
import { AcademyStats } from '@/superadmin/components/academies/AcademyStats';
import { AcademyList } from '@/superadmin/components/academies/AcademyList';

export function SuperAdminDashboard() {
  const { academies } = useAcademyStore();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Panel de Control</h1>
      <AcademyStats academies={academies} />
      <AcademyList academies={academies} />
    </div>
  );
}