import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/currency';
import { formatPercentage } from '@/shared/utils/currency';

type Metrics = {
  totalRevenue: number;
  revenueChange: number;
  totalExpenses: number;
  expenseChange: number;
  netIncome: number;
  netIncomeChange: number;
  paymentRate: number;
  paymentRateChange: number;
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
          {metrics.revenueChange >= 0 ? '+' : ''}{formatPercentage(metrics.revenueChange)}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray">Gastos Totales</p>
            <p className="mt-1 text-2xl font-semibold text-navy">
              {formatCurrency(metrics.totalExpenses)}
            </p>
          </div>
          <div className={`rounded-full p-3 ${
            metrics.expenseChange <= 0 ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {metrics.expenseChange <= 0 ? (
              <TrendingDown className="h-6 w-6 text-green-600" />
            ) : (
              <TrendingUp className="h-6 w-6 text-red-600" />
            )}
          </div>
        </div>
        <p className={`mt-1 text-sm ${
          metrics.expenseChange <= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {metrics.expenseChange >= 0 ? '+' : ''}{formatPercentage(metrics.expenseChange)}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray">Utilidad Neta</p>
            <p className="mt-1 text-2xl font-semibold text-navy">
              {formatCurrency(metrics.netIncome)}
            </p>
          </div>
          <div className={`rounded-full p-3 ${
            metrics.netIncomeChange >= 0 ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <DollarSign className={`h-6 w-6 ${
              metrics.netIncomeChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`} />
          </div>
        </div>
        <p className={`mt-1 text-sm ${
          metrics.netIncomeChange >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {metrics.netIncomeChange >= 0 ? '+' : ''}{formatPercentage(metrics.netIncomeChange)}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray">Tasa de Cobro</p>
            <p className="mt-1 text-2xl font-semibold text-navy">
              {formatPercentage(metrics.paymentRate)}
            </p>
          </div>
          <div className={`rounded-full p-3 ${
            metrics.paymentRateChange >= 0 ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <Users className={`h-6 w-6 ${
              metrics.paymentRateChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`} />
          </div>
        </div>
        <p className={`mt-1 text-sm ${
          metrics.paymentRateChange >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {metrics.paymentRateChange >= 0 ? '+' : ''}{formatPercentage(metrics.paymentRateChange)}
        </p>
      </div>
    </div>
  );
}