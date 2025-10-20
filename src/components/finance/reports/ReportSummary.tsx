import React from 'react';
import { formatCurrency } from '@/shared/utils/currency';

type Summary = {
  income: {
    payments: number;
    otherIncome: number;
    total: number;
  };
  expenses: {
    recurring: number;
    oneTime: number;
    total: number;
  };
  netIncome: number;
  paymentStats: {
    onTime: number;
    late: number;
    pending: number;
    total: number;
  };
};

type ReportSummaryProps = {
  summary: Summary;
};

export function ReportSummary({ summary }: ReportSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-medium text-navy mb-6">Resumen del Período</h3>
      
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray">Ingresos</h4>
          <dl className="space-y-2">
            <div className="flex justify-between">
              <dt className="text-sm text-gray">Pagos de Cursos</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.income.payments)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray">Otros Ingresos</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.income.otherIncome)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray">
              <dt className="text-sm font-medium text-navy">Total Ingresos</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.income.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray">Gastos</h4>
          <dl className="space-y-2">
            <div className="flex justify-between">
              <dt className="text-sm text-gray">Gastos Recurrentes</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.expenses.recurring)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray">Gastos Únicos</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.expenses.oneTime)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray">
              <dt className="text-sm font-medium text-navy">Total Gastos</dt>
              <dd className="text-sm font-medium text-navy">{formatCurrency(summary.expenses.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="sm:col-span-2 pt-4 border-t border-gray">
          <div className="flex justify-between">
            <span className="text-lg font-medium text-navy">Utilidad Neta</span>
            <span className={`text-lg font-medium ${
              summary.netIncome >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatCurrency(summary.netIncome)}
            </span>
          </div>
        </div>

        <div className="sm:col-span-2 pt-6">
          <h4 className="text-sm font-medium text-gray mb-4">Estado de Pagos</h4>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600">
                {summary.paymentStats.onTime}
              </div>
              <div className="text-sm text-gray">A Tiempo</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-yellow-600">
                {summary.paymentStats.pending}
              </div>
              <div className="text-sm text-gray">Pendientes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-red-600">
                {summary.paymentStats.late}
              </div>
              <div className="text-sm text-gray">Atrasados</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}