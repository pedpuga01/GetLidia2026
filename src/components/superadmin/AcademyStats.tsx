import React from 'react';
import { Building2, Users, DollarSign, AlertTriangle } from 'lucide-react';
import { Academy } from '@/types/academy';
import { formatCurrency } from '@/lib/formatters';

type AcademyStatsProps = {
  academies: Academy[];
};

export function AcademyStats({ academies }: AcademyStatsProps) {
  const activeAcademies = academies.filter(a => a.status === 'active').length;
  const totalIncome = academies.reduce((sum, academy) => {
    // Aquí deberías calcular el ingreso basado en el plan de pricing
    return sum + 0; // Placeholder
  }, 0);

  const expiringContracts = academies.filter(academy => {
    if (!academy.contractEndDate) return false;
    const daysUntilExpiration = Math.ceil(
      (new Date(academy.contractEndDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiration <= 30;
  }).length;

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <Building2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Academias Activas</p>
            <p className="text-2xl font-semibold text-gray-900">{activeAcademies}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Total Academias</p>
            <p className="text-2xl font-semibold text-gray-900">{academies.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <DollarSign className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Ingresos Totales</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalIncome)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-yellow-100 p-3">
            <AlertTriangle className="h-6 w-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Contratos por Vencer</p>
            <p className="text-2xl font-semibold text-gray-900">{expiringContracts}</p>
          </div>
        </div>
      </div>
    </div>
  );
}