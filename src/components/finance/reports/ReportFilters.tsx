import React from 'react';
import { Input } from '@/components/ui/Input';

type ReportFiltersProps = {
  startDate: string;
  endDate: string;
  reportType: 'all' | 'income' | 'expenses';
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onReportTypeChange: (type: 'all' | 'income' | 'expenses') => void;
};

export function ReportFilters({
  startDate,
  endDate,
  reportType,
  onStartDateChange,
  onEndDateChange,
  onReportTypeChange
}: ReportFiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      <Input
        label="Fecha Inicio"
        type="date"
        value={startDate}
        onChange={(e) => onStartDateChange(e.target.value)}
        className="border-gray"
      />
      <Input
        label="Fecha Fin"
        type="date"
        value={endDate}
        onChange={(e) => onEndDateChange(e.target.value)}
        className="border-gray"
      />
      <div>
        <label className="block text-sm font-medium text-navy">Tipo de Reporte</label>
        <select
          value={reportType}
          onChange={(e) => onReportTypeChange(e.target.value as 'all' | 'income' | 'expenses')}
          className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="all">Todos</option>
          <option value="income">Solo Ingresos</option>
          <option value="expenses">Solo Gastos</option>
        </select>
      </div>
    </div>
  );
}