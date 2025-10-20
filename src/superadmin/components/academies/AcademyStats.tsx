import React from 'react';
import { Building2, Users, DollarSign, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/currency';
import { Academy } from '@/types/academy';

type AcademyStatsProps = {
  academies: Academy[];
};

export function AcademyStats({ academies }: AcademyStatsProps) {
  const activeAcademies = academies.filter(a => a.status === 'active').length;
  const totalRevenue = academies.reduce((sum, academy) => {
    // Calculate revenue based on pricing plan
    const pricing = {
      basic: 49990,
      pro: 99990,
      enterprise: 199990
    };
    return sum + (pricing[academy.pricingPlan as keyof typeof pricing] || 0);
  }, 0);

  const expiringContracts = academies.filter(academy => {
    if (!academy.contractEndDate) return false;
    const daysUntilExpiration = Math.ceil(
      (new Date(academy.contractEndDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiration <= 30;
  }).length;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Academias Activas</p>
            <p className="text-2xl font-semibold text-navy">{activeAcademies}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Total Academias</p>
            <p className="text-2xl font-semibold text-navy">{academies.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Ingresos Mensuales</p>
            <p className="text-xl font-semibold text-navy">
              {formatCurrency(totalRevenue)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <AlertTriangle className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Contratos por Vencer</p>
            <p className="text-2xl font-semibold text-navy">{expiringContracts}</p>
          </div>
        </div>
      </div>
    </div>
  );
}