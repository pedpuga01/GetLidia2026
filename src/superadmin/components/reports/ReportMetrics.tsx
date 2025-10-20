import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/currency';

type Metrics = {
  totalRevenue: number;
  revenueChange: number;
  activeAcademies: number;
  academyChange: number;
  totalStudents: number;
  studentChange: number;
  averageRevenue: number;
  revenuePerStudent: number;
};

type ReportMetricsProps = {
  metrics: Metrics;
};

export function ReportMetrics({ metrics }: ReportMetricsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray">Ingresos Totales</p>
            <p className="mt-1 text-2xl font-semibold text-navy">
              {formatCurrency(metrics.totalRevenue)}
            </p>
          </div>
          <div className={`rounded-full p-3 ${
            metrics.revenueChange >= 0 ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {metrics.revenueChange >= 0 ? (
              <TrendingUp className="h-6 w-6 text-green-600" />
            ) : (
              <TrendingDown className="h-6 w-6 text-red-600" />
            )}
          </div>
        </div>
        <p className={`mt-1 text-sm ${
          metrics.revenueChange >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {metrics.revenueChange >= 0 ? '+' : ''}{metrics.revenueChange}%
        </p>
      </div>

      {/* Resto de métricas similares */}
    </div>
  );
}