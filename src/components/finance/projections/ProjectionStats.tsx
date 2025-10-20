import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';
import { FinancialProjection } from '@/types/finance';
import { formatCurrency } from '@/lib/formatters';

type ProjectionStatsProps = {
  projections: FinancialProjection[];
};

export function ProjectionStats({ projections }: ProjectionStatsProps) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const currentProjection = projections.find(
    p => p.month === currentMonth.toString() && p.year === currentYear
  );

  const totalProjectedIncome = projections.reduce((sum, p) => sum + p.projectedIncome, 0);
  const totalProjectedExpenses = projections.reduce((sum, p) => sum + p.projectedExpenses, 0);
  const projectedNetIncome = totalProjectedIncome - totalProjectedExpenses;

  const accuracyRate = projections
    .filter(p => p.actualIncome !== undefined && p.actualExpenses !== undefined)
    .reduce((sum, p) => {
      const projectedTotal = p.projectedIncome - p.projectedExpenses;
      const actualTotal = (p.actualIncome || 0) - (p.actualExpenses || 0);
      const difference = Math.abs(projectedTotal - actualTotal);
      const accuracy = 100 - (difference / projectedTotal) * 100;
      return sum + accuracy;
    }, 0) / projections.length;

  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-green-100 p-3">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Ingresos Proyectados</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalProjectedIncome)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-red-100 p-3">
            <TrendingDown className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Gastos Proyectados</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(totalProjectedExpenses)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-blue-100 p-3">
            <DollarSign className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Utilidad Proyectada</p>
            <p className="text-2xl font-semibold text-gray-900">
              {formatCurrency(projectedNetIncome)}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-purple-100 p-3">
            <Percent className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">Precisión Histórica</p>
            <p className="text-2xl font-semibold text-gray-900">
              {accuracyRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}