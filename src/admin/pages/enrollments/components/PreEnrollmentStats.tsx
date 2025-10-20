import React from 'react';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import { PreEnrollment } from '@/types/enrollment';

type PreEnrollmentStatsProps = {
  preEnrollments: PreEnrollment[];
};

export function PreEnrollmentStats({ preEnrollments }: PreEnrollmentStatsProps) {
  const totalPreEnrollments = preEnrollments.length;
  const pendingPreEnrollments = preEnrollments.filter(pe => pe.status === 'pending').length;
  const convertedPreEnrollments = preEnrollments.filter(pe => pe.status === 'converted').length;
  const conversionRate = totalPreEnrollments > 0 
    ? (convertedPreEnrollments / totalPreEnrollments) * 100 
    : 0;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Total Prematrículas</p>
            <p className="text-2xl font-semibold text-navy">{totalPreEnrollments}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Pendientes</p>
            <p className="text-2xl font-semibold text-navy">{pendingPreEnrollments}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <UserCheck className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Convertidas</p>
            <p className="text-2xl font-semibold text-navy">{convertedPreEnrollments}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-light p-3">
            <UserX className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray">Tasa de Conversión</p>
            <p className="text-2xl font-semibold text-navy">
              {conversionRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}