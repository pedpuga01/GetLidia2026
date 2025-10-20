import React from 'react';
import { Input } from '@/shared/components/ui/Input';

type ReportFiltersProps = {
  startDate: string;
  endDate: string;
  academyId: string;
  onFilterChange: (filters: { startDate: string; endDate: string; academyId: string }) => void;
};

export function ReportFilters({ startDate, endDate, academyId, onFilterChange }: ReportFiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      <Input
        label="Fecha Inicio"
        type="date"
        value={startDate}
        onChange={(e) => onFilterChange({ startDate: e.target.value, endDate, academyId })}
      />
      <Input
        label="Fecha Fin"
        type="date"
        value={endDate}
        onChange={(e) => onFilterChange({ startDate, endDate: e.target.value, academyId })}
      />
      <div>
        <label className="block text-sm font-medium text-navy">Academia</label>
        <select
          value={academyId}
          onChange={(e) => onFilterChange({ startDate, endDate, academyId: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
        >
          <option value="">Todas las academias</option>
          {/* Aquí irían las academias */}
        </select>
      </div>
    </div>
  );
}